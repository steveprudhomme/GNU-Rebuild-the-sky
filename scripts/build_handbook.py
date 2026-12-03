"""Publish both DITA handbooks as PDF, offline HTML5, Unix man pages and GNU Info."""

import argparse
from html import escape
from pathlib import Path
import os
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from uuid import uuid4

from handbook_dita_ot import check_html, publish, source_digest
from handbook_terminal import write_info, write_man

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "web/manual"


def load_book(lang):
    folder = ROOT / "docs/manual" / lang
    source = folder / "atlas.ditamap"
    tree = ET.parse(source)
    groups, refs, ids = [], {}, set()
    for group in tree.findall("topichead"):
        topics = []
        for entry in group.findall("topicref"):
            href = entry.attrib["href"]
            file = folder / href
            topic = ET.parse(file).getroot()
            title = topic.findtext("title") or topic.findtext("glossterm")
            key = topic.attrib["id"]
            if not title or href in refs or key in ids:
                raise ValueError(f"Missing title or duplicate topic: {file}")
            ids.add(key)
            refs[href] = (key, title)
            for image in topic.iter("image"):
                if not (
                    file.parent / image.attrib["href"]
                ).is_file() or not image.findtext("alt"):
                    raise ValueError(f"Missing image or alternative text in {file}")
            topics.append((title, topic))
        groups.append((group.attrib["navtitle"], topics))
    if set(refs) != {p.relative_to(folder).as_posix() for p in folder.rglob("*.dita")}:
        raise ValueError(f"Topic files and map references differ in {folder}")
    for _, topics in groups:
        for _, topic in topics:
            for link in topic.iter("xref"):
                if (
                    link.get("scope") != "external"
                    and link.attrib["href"].split("#")[0] not in refs
                ):
                    raise ValueError(f"Unresolved link: {link.attrib['href']}")
    return tree.findtext("title"), groups, refs


def validate(files, dtd_dir):
    if not dtd_dir or not (dtd_dir / "map.dtd").is_file():
        raise FileNotFoundError(
            "OASIS DITA 1.3 grammar not found (install DITA-OT or set --dtd-dir)"
        )
    # Use the Java source launcher supplied by a JDK. Windows also has a .NET validator.
    shell = shutil.which("pwsh") if os.name == "nt" else None
    if shell:
        subprocess.run(
            [
                shell,
                "-NoProfile",
                "-File",
                str(ROOT / "scripts/validate_handbook.ps1"),
                "-DtdDirectory",
                str(dtd_dir),
            ],
            check=True,
        )
    else:
        subprocess.run(
            [
                "java",
                str(ROOT / "scripts/ValidateHandbook.java"),
                str(dtd_dir),
                *(str(path) for path in files),
            ],
            check=True,
        )


def gateway(lang, book):
    title, groups, refs = book
    other = "en" if lang == "fr" else "fr"
    atlas, switch, pdf, contents = (
        ("Ouvrir l’atlas", "English", "Manuel PDF", "Sommaire")
        if lang == "fr"
        else ("Open the atlas", "Français", "PDF handbook", "Contents")
    )
    sections = []
    for heading, topics in groups:
        items = []
        for label, topic in topics:
            key = topic.attrib["id"]
            src = next(
                filename for filename, (entry, _) in refs.items() if entry == key
            )
            url = f"html5/{lang}/{Path(src).with_suffix('.html').as_posix()}"
            items.append(
                f'<li><a data-topic id="{escape(key)}" href="{escape(url)}">{escape(label)}</a></li>'
            )
        sections.append(
            f"<section><h2>{escape(heading)}</h2><ul>{''.join(items)}</ul></section>"
        )
    return f"""<!doctype html>
<html lang="{lang}-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)}</title><link rel="stylesheet" href="manual.css"></head>
<body><a class="skip" href="#content">{contents}</a><header><a href="../?lang={lang}">{atlas}</a><a href="{other}.html" lang="{other}">{switch}</a><a href="manual-{lang}.pdf">{pdf}</a></header>
<main id="content"><h1>{escape(title)}</h1><nav><a href="html5/{lang}/index.html">{contents}</a></nav>{"".join(sections)}</main>
<script>const link=document.getElementById(location.hash.slice(1));if(link?.matches("a[data-topic]"))location.replace(link.href);</script></body></html>
"""


def publish_terminal(fmt, book, lang, dest, makeinfo, version):
    target = dest / fmt / lang
    target.parent.mkdir(parents=True, exist_ok=True)
    stage = target.parent / (".stage-" + uuid4().hex)
    stage.mkdir()
    try:
        if fmt == "man":
            write_man(book, lang, stage, version)
        else:
            try:
                write_info(book, lang, stage, makeinfo)
            except (OSError, ValueError, subprocess.CalledProcessError):
                if (
                    not (target / "atlas.info").exists()
                    and (stage / "atlas.texi").is_file()
                ):
                    target.mkdir(exist_ok=True)
                    (stage / "atlas.texi").replace(target / "atlas.texi")
                raise
        target.mkdir(exist_ok=True)
        for file in stage.iterdir():
            file.replace(target / file.name)
    finally:
        shutil.rmtree(stage)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=OUTPUT)
    parser.add_argument("--lang", choices=("fr", "en", "all"), default="all")
    parser.add_argument(
        "--format", choices=("pdf", "html5", "man", "info", "all"), default="all"
    )
    parser.add_argument("--dita", help="DITA-OT executable")
    parser.add_argument("--makeinfo", help="GNU texi2any or makeinfo executable")
    parser.add_argument(
        "--dtd-dir", type=Path, help="OASIS technicalContent/dtd directory"
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="check source structure, links and available HTML5 editions",
    )
    args = parser.parse_args()
    languages = ("fr", "en") if args.lang == "all" else (args.lang,)
    books = {lang: load_book(lang) for lang in languages}
    if len(books) == 2 and books["fr"][2].keys() != books["en"][2].keys():
        raise ValueError("Different topic sets in the two maps")
    output = args.output.resolve()
    print(
        "XML OK: "
        + ", ".join(
            f"{lang}: {len(book[2])} topics + map" for lang, book in books.items()
        ),
        flush=True,
    )
    if args.check:
        for lang, book in books.items():
            if (output / "html5" / lang).exists():
                edition = output / "html5" / lang
                check_html(edition)
                if (edition / "source.sha256").read_text(
                    encoding="ascii"
                ) != source_digest(lang):
                    raise ValueError(f"Stale HTML5 edition: {lang}")
                if (output / f"{lang}.html").read_text(encoding="utf8") != gateway(
                    lang, book
                ):
                    raise ValueError(f"Rebuild the {lang} navigation page")
        return 0
    dita = shutil.which(args.dita or "dita")
    compiler = (
        shutil.which(args.makeinfo)
        if args.makeinfo
        else shutil.which("texi2any") or shutil.which("makeinfo")
    )
    grammar = args.dtd_dir
    if not grammar and dita:
        grammar = (
            Path(dita).resolve().parents[1]
            / "plugins/org.oasis-open.dita.v1_3/dtd/technicalContent/dtd"
        )
    sources = [
        p
        for lang in books
        for p in sorted((ROOT / "docs/manual" / lang).glob("*.dita*"))
    ]
    errors = []
    try:
        validate(sources, grammar)
    except (OSError, subprocess.CalledProcessError) as e:
        errors.append(f"DTD: {e}")
        if isinstance(e, subprocess.CalledProcessError):
            print(errors[-1], file=sys.stderr)
            return 1
    formats = (
        ("pdf", "html5", "man", "info") if args.format == "all" else (args.format,)
    )
    version = (ROOT / "VERSION").read_text().strip()
    for lang, book in books.items():
        for fmt in formats:
            try:
                if fmt in {"pdf", "html5"}:
                    publish(dita, lang, output, fmt)
                    if fmt == "html5":
                        (output / f"{lang}.html").write_text(
                            gateway(lang, book), encoding="utf8"
                        )
                        if output != OUTPUT:
                            shutil.copyfile(
                                OUTPUT / "manual.css", output / "manual.css"
                            )
                else:
                    publish_terminal(fmt, book, lang, output, compiler, version)
                print(f"{lang} {fmt}: OK", flush=True)
            except (OSError, ValueError, subprocess.CalledProcessError) as e:
                errors.append(f"{lang} {fmt}: {e}")
    for message in errors:
        print(message, file=sys.stderr)
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
