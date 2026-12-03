"""Check the illustrated Cardboard procedure in the generated PDF and offline HTML5."""

import argparse
import re
import shutil
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader


def outlines(entries):
    for entry in entries:
        if isinstance(entry, list):
            yield from outlines(entry)
        else:
            yield entry


def check_pdf(path, lang):
    reader = PdfReader(path)
    headings = {
        "fr": "Explorer avec Google Cardboard",
        "en": "Explore with Google Cardboard",
    }
    bookmark = next(
        (d for d in outlines(reader.outline) if headings[lang] in d.title), None
    )
    if bookmark is None:
        raise ValueError(f"{path}: missing Cardboard bookmark")
    start = reader.get_destination_page_number(bookmark)
    if start < 0:
        raise ValueError(f"{path}: invalid bookmark destination")
    # The procedure can continue onto subsequent pages.
    pages = list(reader.pages[start : start + 4])
    body = " ".join(" ".join(page.extract_text().split()) for page in pages)
    phrase = "en mode paysage" if lang == "fr" else "in landscape mode"
    if phrase not in body or not any(page.images for page in pages):
        raise ValueError(f"{path}: missing illustrated procedure")
    if lang == "fr" and not re.search("[éèêà]", body):
        raise ValueError(f"{path}: unreadable accented text")
    for page in reader.pages:
        for ref in page.get("/Annots", []):
            annot = ref.get_object()
            action = annot.get("/A", {})
            dest = annot.get("/Dest") or (
                action.get("/D") if action.get("/S") == "/GoTo" else None
            )
            if isinstance(dest, str) and dest in reader.named_destinations:
                if (
                    reader.get_destination_page_number(reader.named_destinations[dest])
                    >= 0
                ):
                    return
            if (
                isinstance(dest, list)
                and dest
                and dest[0].get_object().get("/Type") == "/Page"
            ):
                return
    raise ValueError(f"{path}: no resolvable internal PDF link")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    root = args.directory.resolve()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=shutil.which("google-chrome")
        )
        for lang in ("fr", "en"):
            check_pdf(root / f"manual-{lang}.pdf", lang)
            page = browser.new_page(offline=True)
            page.goto((root / "html5" / lang / "index.html").as_uri())
            page.locator('a[href$="cardboard.html"]').first.click()
            for part in ("cardboard-start", "cardboard-eyes"):
                image = page.locator(f'img[src*="{part}-{lang}.jpg"]').first
                image.scroll_into_view_if_needed()
                image.evaluate("(img) => img.decode()")
            print(
                f"{lang}: PDF bookmark, internal link and procedure; offline HTML5 navigation and screenshots OK"
            )
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
