"""Atlas local Seestar. Les dossiers sources sont ouverts en lecture seulement."""
import argparse
import math
import hashlib
import json
import unicodedata
import os
import re
import shutil
import warnings
import webbrowser
from urllib.request import urlopen
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import numpy as np
from astropy.io import fits
from astropy.wcs import WCS, FITSFixedWarning
from PIL import Image

BASE = Path(__file__).resolve().parents[1]
WEB = BASE / "web"
OUT = WEB / "atlas"
TYPES = json.loads((BASE / "objets.json").read_text("utf8"))
SKIP = {"cache", "catalogues", "site", "site_bk", "astrogalery", "__pycache__", "data"}
SOLAR = re.compile(r"\b(sun|solar|soleil|moon|lunar|lune|planetary|plan[ée]taire|mercury|mercure|venus|vénus|mars|jupiter|saturn[e]?|uranus|neptune|pluto[n]?)\b", re.I)
ID = re.compile(r"^(NGC|IC|M|C|LDN|SH2)\s*[- ]?\s*0*(\d+)$", re.I)
GRID = 6


def object_type(name):
    folded = " ".join("".join(c for c in unicodedata.normalize("NFKD", name) if c.isascii()).casefold().split())
    if folded in TYPES:
        return TYPES[folded]
    if re.fullmatch(r"(hip|hd|sao)\s*\d+", folded):
        return "Étoile"
    match = ID.fullmatch(re.sub(r"SH\s+2", "SH2", name.strip(), flags=re.I))
    if match:
        prefix, number = match[1].upper(), int(match[2])
        if prefix == "LDN" and 1 <= number <= 1802:
            return "Nébuleuse obscure"
        if prefix == "SH2" and 1 <= number <= 313:
            return "Nébuleuse"
        return TYPES.get(prefix + str(number))


def excluded(name):
    return bool(SOLAR.search(name.replace("_", " ")))


def classify(folder, stem, header):
    names = [str(header.get("OBJECT", "")).strip()]
    target = re.match(r"Stacked_\d+_(.*?)_[\d.]+s(?:_|$)", stem, re.I)
    if target:
        names.append(target[1])
    names = [s for s in names if s]
    if excluded(folder) or any(excluded(s) for s in names):
        return None
    if not names:
        names = [folder]
    # Tous les identifiants fournis doivent désigner une cible admise.
    if all(object_type(s) for s in names):
        return names[0], object_type(names[0])


def projection(header, width, height):
    if not all(key in header for key in ("CRPIX1","CRPIX2","CRVAL1","CRVAL2")):
        raise ValueError("WCS incomplet")
    if not any(key in header for key in ("CD1_1","CD1_2","CDELT1")):
        raise ValueError("Échelle WCS absente")
    with warnings.catch_warnings():
        warnings.simplefilter("ignore", FITSFixedWarning)
        wcs = WCS(header, naxis=2, relax=True)
        if not wcs.has_celestial:
            raise ValueError("WCS céleste absent")
        u,v = np.meshgrid(np.linspace(0,1,GRID+1), np.linspace(0,1,GRID+1))
        sky = wcs.celestial.pixel_to_world(u*width-.5,v*height-.5).icrs
        ra,dec = sky.ra.rad,sky.dec.rad
    vertices = np.stack([np.cos(dec)*np.cos(ra),np.sin(dec),np.cos(dec)*np.sin(ra)],axis=-1)
    if not np.isfinite(vertices).all():
        raise ValueError("Projection WCS invalide")
    return vertices.reshape(-1,3).round(9).tolist()


def make_texture(jpg, fit, dest, size):
    if jpg:
        with Image.open(jpg) as im:
            if im.size != size:
                raise ValueError("Dimensions JPEG et WCS incompatibles")
            im.verify()
        shutil.copyfile(jpg, dest)
    else:
        data = fits.getdata(fit).astype(np.float32)
        if data.ndim == 3:
            data = np.moveaxis(data,0,-1)
        lo,hi = np.nanpercentile(data,[1,99.8])
        data = np.arcsinh(8*np.clip((data-lo)/max(hi-lo,1),0,1))/np.arcsinh(8)
        Image.fromarray((255*data).astype("uint8")).save(dest,format="JPEG",quality=94)


def exposure_info(header, stem):
    match = re.match(r"Stacked_(\d+)_.+?_([\d.]+)s(?:_|$)", stem, re.I)
    def positive(*values):
        for value in values:
            try:
                number = float(value)
            except (TypeError, ValueError):
                continue
            if math.isfinite(number) and number > 0:
                return number
        return 0

    seconds = positive(header.get("EXPTIME"), header.get("EXPOSURE"), match[2] if match else None)
    count = positive(header.get("STACKCNT"), match[1] if match else None)
    total = positive(header.get("TOTALEXP"), count * seconds)
    return dict(exposure=total, singleExposure=seconds or None)


def build(root, lang="fr"):
    if not root.is_dir():
        if lang == "en":
            raise SystemExit(f"Folder not found: {root}")
        raise SystemExit(f"Dossier introuvable : {root}")
    OUT.mkdir(parents=True,exist_ok=True)
    solved = {}
    for path in (root/"site/data/solved").glob("*-wcs.fits"):
        # La galerie préfixe le nom original par le nom de la cible.
        pos = path.name.lower().find("stacked_")
        if pos >= 0:
            solved[path.name[pos:-9].casefold()] = path
    rows, errors = [], []
    filtered = 0
    for folder, dirs, files in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d.lower() not in SKIP and not d.startswith(".")
                         and not re.search(r"[-_]sub\b|[-_]sub_",d,re.I) and not excluded(d))
        folder = Path(folder)
        groups = {}
        for filename in sorted(files):
            p = folder/filename
            if p.suffix.lower() in {".jpg",".jpeg",".fit",".fits"} and not re.search(r"(_thn|_sub)$|^(Light|Video)_",p.stem,re.I):
                groups.setdefault(p.stem,{})[p.suffix.lower()] = p
        for stem, paths in groups.items():
            fit = paths.get(".fit") or paths.get(".fits")
            jpg = paths.get(".jpg") or paths.get(".jpeg")
            source = fit or jpg
            try:
                h = fits.getheader(fit) if fit else {}
                obj = classify(folder.name,stem,h)
                if not obj:
                    filtered += 1
                    continue
                side = folder/(stem+".wcs")
                side = side if side.is_file() else solved.get(stem.casefold())
                if not h.get("CTYPE1") and not side and jpg:
                    digest = hashlib.sha256(jpg.read_bytes()).hexdigest()
                    registered = BASE/"solutions"/(digest+".wcs")
                    if registered.is_file():
                        side = registered
                wh = h if h.get("CTYPE1") else (fits.getheader(side) if side else {})
                width = int(wh.get("IMAGEW") or wh.get("NAXIS1",0))
                height = int(wh.get("IMAGEH") or wh.get("NAXIS2",0))
                if not width or not height:
                    raise ValueError("Solution WCS absente")
                verts = projection(wh,width,height)
                fingerprint = [(str(p),p.stat().st_size,p.stat().st_mtime_ns) for p in (jpg,fit,side) if p]
                key = hashlib.sha256(repr(fingerprint).encode()).hexdigest()[:24]
                dest = OUT/(key+".jpg")
                if not dest.exists():
                    tmp = dest.with_suffix(".part")
                    make_texture(jpg,fit,tmp,(width,height))
                    tmp.replace(dest)
                thumb = OUT/(key+"-sm.jpg")
                if not thumb.exists():
                    with Image.open(dest) as image:
                        image.thumbnail((110,110))
                        image.save(thumb)
                rows.append(dict(name=obj[0],kind=obj[1],date=str(h.get("DATE-OBS",""))[:10],
                                 source=str(source.relative_to(root)),tex=dest.name,vertices=verts,
                                 **exposure_info(h,stem)))
            except Exception as exc:
                errors.append(dict(source=str(source.relative_to(root)),reason=str(exc)))
    rows.sort(key=lambda r:(r["name"],r["exposure"],r["date"]))
    catalog = dict(grid=GRID,photos=rows,errors=errors,filtered=filtered)
    tmp = OUT/"catalog.tmp"
    tmp.write_text(json.dumps(catalog,ensure_ascii=False,allow_nan=False,separators=(",",":")),"utf8")
    tmp.replace(OUT/"catalog.json")
    if lang == "en":
        print(f"{len(rows)} photos projected, {len({r['name'] for r in rows})} targets, {len(errors)} photos to review.", flush=True)
        return
    print(f"{len(rows)} photos projetées, {len(set(r['name'] for r in rows))} cibles, {len(errors)} photos à vérifier.",flush=True)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--source",type=Path,default=Path("E:/MyWorks"),help="Dossier des observations / Observation folder")
    parser.add_argument("--index-only",help="Indexer puis quitter / Build the index and exit",action="store_true")
    parser.add_argument("--no-browser",help="Garder le navigateur fermé / Skip opening a browser",action="store_true")
    parser.add_argument("--port",help="Port du serveur local / Local server port",type=int,default=8765)
    parser.add_argument("--version", action="version", version=(BASE / "VERSION").read_text("utf8").strip())
    parser.add_argument("--lang", choices=("fr", "en"), default="fr", help="Langue de la console / Console language")
    args=parser.parse_args()
    build(args.source.resolve(), args.lang)
    if not args.index_only:
        url=f"http://localhost:{args.port}/"
        try:
            server=ThreadingHTTPServer(("127.0.0.1",args.port),partial(SimpleHTTPRequestHandler,directory=str(WEB)))
        except OSError:
            with urlopen(url,timeout=2) as response:
                if b"<title>GNU Rebuild The Sky</title>" not in response.read(1024):
                    if args.lang == "en":
                        raise SystemExit(f"Port {args.port} is in use. Choose another with --port.")
                    raise SystemExit(f"Port {args.port} déjà utilisé. Choisir un autre port avec --port.")
            if not args.no_browser:
                webbrowser.open(url)
            raise SystemExit(0)
        print(url,flush=True)
        if not args.no_browser:
            webbrowser.open(url)
        server.serve_forever()
