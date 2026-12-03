"""Publish the project's DITA maps as accessible single-page handbooks."""
import argparse
from html import escape
import os
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "web/manual"
TAGS = {
    "p": "p", "shortdesc": "p", "codeph": "code", "uicontrol": "strong",
    "steps": "ol", "step": "li", "fig": "figure", "title": "figcaption",
    "dl": "dl", "dt": "dt", "dd": "dd",
}
CONTAINERS = {"taskbody", "conbody", "refbody", "troublebody", "glossdef", "section",
              "dlentry", "cmd", "info", "condition", "troubleSolution", "steps-unordered"}
LABELS = {"prereq": ("Avant de commencer", "Before you start"),
          "result": ("Résultat à vérifier", "Check your result"),
          "cause": ("Cause possible", "Possible cause"), "remedy": ("À essayer", "What to try")}


def render(node, source, lang):
    if node.tag == "image":
        path = (source.parent / node.attrib["href"]).resolve()
        if not path.is_file():
            raise FileNotFoundError(path)
        url = Path(os.path.relpath(path, OUTPUT)).as_posix()
        alt = node.findtext("alt")
        if not alt or not alt.strip():
            raise ValueError(f"Missing alt text in {source}")
        width = int(node.attrib["width"].removesuffix("px")) if "width" in node.attrib else None
        size = f' width="{width}"' if width else ""
        return f'<img loading="lazy" src="{escape(url)}" alt="{escape(alt)}"{size}>'
    inner = escape(node.text or "") + "".join(
        render(child, source, lang) + escape(child.tail or "") for child in node)
    if node.tag in LABELS:
        label = LABELS[node.tag][lang == "en"]
        return f"<p><strong>{label}</strong></p>{inner}"
    if node.tag in CONTAINERS:
        return inner
    tag = TAGS[node.tag]
    return f"<{tag}>{inner}</{tag}>"


def build(lang):
    base = ROOT / "docs/manual" / lang
    book = ET.parse(base / "atlas.ditamap").getroot()
    title = escape(book.findtext("title"))
    fr = lang == "fr"
    skip, atlas, other, switch, contents = (
        ("Aller au manuel", "Ouvrir l’atlas", "en", "English", "Sommaire") if fr else
        ("Skip to handbook", "Open the atlas", "fr", "Français", "Contents"))
    pdf = "Télécharger le manuel (PDF)" if fr else "Download the handbook (PDF)"
    navigation, sections = [], []
    for group in book.findall("topichead"):
        links = []
        for ref in group.findall("topicref"):
            path = base / ref.attrib["href"]
            topic = ET.parse(path).getroot()
            anchor = escape(topic.attrib["id"])
            heading = escape(topic.findtext("title") or topic.findtext("glossterm"))
            links.append(f'<li><a href="#{anchor}">{heading}</a></li>')
            body = "".join(render(child, path, lang) for child in topic
                           if child.tag not in {"title", "glossterm"})
            sections.append(f'<section id="{anchor}"><h2>{heading}</h2>{body}</section>')
        navigation.append(f'<li><strong>{escape(group.attrib["navtitle"])}</strong>'
                          f'<ul>{"".join(links)}</ul></li>')
    return f'''<!doctype html>
<html lang="{lang}-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · GNU Rebuild The Sky</title><link rel="stylesheet" href="manual.css"></head>
<body><a class="skip" href="#content">{skip}</a><header><a href="../?lang={lang}">{atlas}</a><a lang="{other}" href="{other}.html">{switch}</a><a href="manual-{lang}.pdf">{pdf}</a></header>
<main id="content" tabindex="-1"><h1>{title}</h1><nav aria-label="{contents}"><ul>{"".join(navigation)}</ul></nav>
{chr(10).join(sections)}</main></body></html>
'''


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check for stale published pages")
    args = parser.parse_args()
    for language in ("fr", "en"):
        output = OUTPUT / f"{language}.html"
        html = build(language)
        if args.check:
            if html != output.read_text(encoding="utf8"):
                parser.exit(1, f"Rebuild {output.name} with python scripts/build_handbook.py\n")
        else:
            output.write_text(html, encoding="utf8")
