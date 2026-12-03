"""Check the published handbook and its local navigation without a network connection."""
from html.parser import HTMLParser
from pathlib import Path
import unittest
from urllib.parse import urlsplit

WEB = Path(__file__).resolve().parents[1] / "web"


class Markup(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.elements = []
        self.headings = []
        self.feed(path.read_text("utf8"))

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))
        if tag in {"h1", "h2", "h3"}:
            self.headings.append(tag)

    def attrs(self, tag):
        return [attrs for name, attrs in self.elements if name == tag]


class HandbookTests(unittest.TestCase):
    def test_handbook_navigation(self):
        pages = WEB / "manual"
        for lang, other in (("fr", "en"), ("en", "fr")):
            with self.subTest(language=lang):
                page = Markup(pages / f"{lang}.html")
                self.assertEqual(page.attrs("html")[0]["lang"], f"{lang}-CA")
                self.assertEqual(page.headings, ["h1"] + ["h2"] * len(page.attrs("section")))
                ids = [attrs["id"] for _, attrs in page.elements if "id" in attrs]
                self.assertEqual(len(ids), len(set(ids)))
                links = page.attrs("a")
                self.assertEqual(links[0]["href"], "#content")
                self.assertIn(f"{other}.html", [link["href"] for link in links])
                self.assertIn(f"../?lang={lang}", [link["href"] for link in links])
                for link in links:
                    target = urlsplit(link["href"])
                    if target.fragment:
                        self.assertIn(target.fragment, ids)
                    if target.path:
                        self.assertTrue((pages / target.path).exists())
                for img in page.attrs("img"):
                    self.assertTrue(img.get("alt", "").strip())
                    self.assertTrue((pages / img["src"]).is_file())

    def test_atlas_entry_and_deployment(self):
        app = Markup(WEB / "index.html")
        entry = next(a for a in app.attrs("a") if a.get("id") == "manual-link")
        self.assertTrue((WEB / entry["href"]).is_file())
        workflow = WEB.parent / ".github/workflows/demo.yml"
        steps = workflow.read_text("utf8")
        self.assertIn('python scripts/build_handbook.py --output "$RUNNER_TEMP/handbook"', steps)
        self.assertIn('cp -r "$RUNNER_TEMP/handbook" public/manual', steps)
