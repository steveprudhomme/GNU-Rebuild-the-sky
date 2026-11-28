import json
import subprocess
import sys
import shutil
import uuid
from tempfile import gettempdir
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
from astropy.io import fits

from src import atlas

ROOT = atlas.BASE


class ImportTests(unittest.TestCase):
    def test_exclude_planets_and_keep_stars(self):
        self.assertIsNone(atlas.classify("Jupiter", "Stacked_3_Jupiter_10s", {}))
        self.assertEqual(atlas.object_type("Polaris"), "Étoile")
        self.assertEqual(atlas.object_type("M 40"), "Étoile double")

    def test_synthetic_stack_reindexes_without_duplicating(self):
        root = Path(gettempdir()) / str(uuid.uuid4())
        root.mkdir()
        self.addCleanup(shutil.rmtree, root)
        with self.subTest(source=root.name):
            source = root / "input"
            target = source / "M 31"
            target.mkdir(parents=True)
            header = fits.Header({
                "OBJECT": "M 31", "CTYPE1": "RA---TAN", "CTYPE2": "DEC--TAN",
                "CRPIX1": 16.5, "CRPIX2": 16.5, "CRVAL1": 0., "CRVAL2": 0.,
                "CDELT1": -0.001, "CDELT2": 0.001,
            })
            pixels = np.arange(1024, dtype=np.int16).reshape(32, 32)
            fits.writeto(target / "Stacked_3_M 31_10s.fit", pixels, header)
            output = root / "output"
            with patch.object(atlas, "OUT", output):
                atlas.build(source)
                first = (output / "catalog.json").read_bytes()
                atlas.build(source)
                self.assertEqual(first, (output / "catalog.json").read_bytes())
            catalog = json.loads(first)
            self.assertEqual(catalog["errors"], [])
            self.assertEqual(len(catalog["photos"]), 1)
            row = catalog["photos"][0]
            self.assertEqual(row["name"], "M 31")
            self.assertTrue((output / row["tex"]).is_file())
            np.testing.assert_allclose(row["vertices"][24], [1, 0, 0], atol=1e-6)

    def test_catalog_and_version(self):
        objects = json.loads((ROOT / "web/messier.json").read_text("utf8"))
        self.assertEqual([r["name"] for r in objects], [f"M {i}" for i in range(1, 111)])
        version = (ROOT / "VERSION").read_text("utf8").strip()
        self.assertRegex(version, r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")
        self.assertIn(f"## {version} ", (ROOT / "CHANGELOG.md").read_text("utf8"))
        cli = subprocess.check_output([sys.executable, "atlas.py", "--version"], cwd=ROOT, text=True)
        self.assertEqual(cli.strip(), version)
