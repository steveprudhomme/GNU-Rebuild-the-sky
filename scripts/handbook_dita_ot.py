"""Run the standard DITA-OT HTML5 and PDF2 transformations on one language."""

from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
import os
import shutil
import subprocess
from urllib.parse import unquote, urlsplit
from uuid import uuid4
from xml.dom import minidom

ROOT = Path(__file__).resolve().parents[1]


def source_digest(lang):
    source = ROOT / "docs/manual" / lang
    digest = sha256()
    images = set()
    for file in sorted(source.rglob("*.dita*")):
        digest.update(file.relative_to(source).as_posix().encode())
        digest.update(file.read_text(encoding="utf8").encode())
        for image in minidom.parse(str(file)).getElementsByTagName("image"):
            images.add((file.parent / unquote(image.getAttribute("href"))).resolve())
    for file in sorted(images):
        digest.update(file.relative_to(ROOT).as_posix().encode())
        digest.update(file.read_bytes())
    return digest.hexdigest()


def stage_map(language, target):
    """Keep the DOCTYPEs and bring shared images within the map's input tree."""
    source = ROOT / "docs/manual" / language
    target.mkdir()
    shutil.copytree(source, target, dirs_exist_ok=True)
    for topic in source.rglob("*.dita"):
        document = minidom.parse(str(topic))
        staged = target / topic.relative_to(source)
        for image in document.getElementsByTagName("image"):
            asset = (topic.parent / unquote(image.getAttribute("href"))).resolve()
            dest = target / "_assets" / asset.relative_to(ROOT)
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(asset, dest)
            image.setAttribute(
                "href", Path(os.path.relpath(dest, staged.parent)).as_posix()
            )
        staged.write_bytes(document.toxml(encoding="UTF-8"))
    return target / "atlas.ditamap"


class PageLinks(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.targets = []
        self.anchors = set()
        self.feed(path.read_text(encoding="utf8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.anchors.add(attrs["id"])
        for key in ("href", "src"):
            if attrs.get(key):
                self.targets.append(attrs[key])


def check_html(folder):
    pages = {p.resolve(): PageLinks(p) for p in folder.rglob("*.html")}
    index = folder / "index.html"
    if index.resolve() not in pages or len(pages) < 2:
        raise ValueError("The HTML5 output needs index.html and topic pages.")
    for path, page in pages.items():
        for ref in page.targets:
            url = urlsplit(ref)
            if url.scheme or url.netloc:
                continue
            dest = (path.parent / unquote(url.path)).resolve() if url.path else path
            if not dest.is_relative_to(folder.resolve()) or not dest.is_file():
                raise ValueError(f"Missing offline resource: {path.name} -> {ref}")
            if (
                url.fragment
                and dest in pages
                and unquote(url.fragment) not in pages[dest].anchors
            ):
                raise ValueError(f"Missing HTML5 anchor: {path.name} -> {ref}")


def publish(dita, lang, output, fmt):
    if fmt not in {"pdf", "html5"}:
        raise ValueError(fmt)
    if not dita:
        raise FileNotFoundError("DITA Open Toolkit: dita executable not found")
    output = Path(output).resolve()
    output.mkdir(parents=True, exist_ok=True)
    stage = output / (".dita-build-" + uuid4().hex)
    stage.mkdir()
    try:
        source = stage_map(lang, stage / "input")
        result = stage / "result"
        options = ["--pdf.formatter=fop"] if fmt == "pdf" else ["--nav-toc=full"]
        subprocess.run(
            [
                str(dita),
                f"--input={source}",
                f"--format={fmt}",
                f"--output={result}",
                "--processing-mode=strict",
                *options,
            ],
            check=True,
            cwd=stage,
        )
        if fmt == "pdf":
            pdf = result / "atlas.pdf"
            with pdf.open("rb") as stream:
                if stream.read(5) != b"%PDF-":
                    raise ValueError("DITA-OT did not produce a PDF.")
            pdf.replace(output / f"manual-{lang}.pdf")
        else:
            check_html(result)
            (result / "source.sha256").write_text(source_digest(lang), encoding="ascii")
            dest = output / "html5" / lang
            dest.parent.mkdir(parents=True, exist_ok=True)
            # Keep the previous edition available if the directory swap fails.
            previous = stage / "previous"
            if dest.exists():
                dest.rename(previous)
            try:
                result.rename(dest)
            except OSError:
                if previous.exists():
                    previous.rename(dest)
                raise
    finally:
        shutil.rmtree(stage)
