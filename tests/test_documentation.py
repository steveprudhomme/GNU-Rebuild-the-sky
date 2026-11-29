"""Offline checks for bilingual documentation and its reference inventory."""
import csv
import json
import re
import unittest
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
KIT = ROOT / "docs" / "redaction"


def project_guides():
    for directory in (ROOT, ROOT / "docs", KIT):
        for path in sorted(directory.glob("*.md")):
            if path.name not in {"LICENSE.md", "LICENSE.fr.md"}:
                yield path


class DocumentationTests(unittest.TestCase):
    def test_translation_links(self):
        for path in project_guides():
            with self.subTest(path=path.name):
                if path.name.endswith(".en.md"):
                    other = path.with_name(path.name.removesuffix(".en.md") + ".md")
                else:
                    other = path.with_suffix(".en.md")
                self.assertTrue(other.is_file(), other)
                self.assertIn(f"]({other.name})", path.read_text("utf8"))

    def test_local_links(self):
        for path in [*project_guides(), ROOT / "LICENSE.fr.md"]:
            for target in re.findall(r"\]\(([^)\s]+)\)", path.read_text("utf8")):
                url = urlsplit(target)
                if url.scheme or not url.path:
                    continue
                with self.subTest(page=path.name, target=target):
                    self.assertTrue((path.parent / url.path).exists())

    def test_release_history_matches(self):
        def releases(filename):
            return re.findall(r"^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})$",
                              (ROOT / filename).read_text("utf8"), re.MULTILINE)
        french = releases("CHANGELOG.md")
        self.assertEqual(french, releases("CHANGELOG.en.md"))
        self.assertEqual(french[0][0], (ROOT / "VERSION").read_text().strip())

    def test_about_shows_release_version(self):
        version = (ROOT / "VERSION").read_text().strip()
        self.assertIn(f'"Version · {version}"', (ROOT / "web/sky.js").read_text("utf8"))

    def test_resource_inventory(self):
        entries = json.loads((KIT / "inventaire.json").read_text("utf-8-sig"))
        with (KIT / "inventaire.csv").open(encoding="utf-8-sig", newline="") as stream:
            self.assertEqual(entries, list(csv.DictReader(stream)))
        paths = []
        for entry in entries:
            path = entry["dossier"] + "/" + entry["fichier"]
            shortcut = (KIT / (path + ".url")).read_text("utf-8-sig")
            self.assertIn("URL=" + entry["url"], shortcut.splitlines())
            paths.append(path)
        checksums = []
        for line in (KIT / "SHA256SUMS").read_text().splitlines():
            digest, path = line.split("  ", 1)
            self.assertRegex(digest, r"^[a-f0-9]{64}$")
            checksums.append(path)
        self.assertCountEqual(paths, checksums)
