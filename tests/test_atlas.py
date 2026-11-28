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

    def test_seestar_exposure_variants(self):
        stem = "Stacked_270_M 31_10.0s_IRCUT"
        self.assertEqual(atlas.exposure_info({}, stem), {"exposure": 2700, "singleExposure": 10})
        self.assertEqual(atlas.exposure_info({"EXPTIME": "n/a", "TOTALEXP": 120}, stem),
                         {"exposure": 120, "singleExposure": 10})
        self.assertIsNone(atlas.exposure_info({"EXPTIME": "NaN"}, "M 31")["singleExposure"])

    def test_rotated_jpeg_with_external_sip_solution(self):
        from PIL import Image

        root = Path(gettempdir()) / str(uuid.uuid4())
        root.mkdir()
        self.addCleanup(shutil.rmtree, root)
        folder = root / "input" / "M 31"
        folder.mkdir(parents=True)
        stem = "Stacked_270_M 31_10.0s"
        Image.new("RGB", (32, 32)).save(folder / (stem + ".jpg"))
        header = fits.Header({
            "IMAGEW": 32, "IMAGEH": 32, "CTYPE1": "RA---TAN-SIP", "CTYPE2": "DEC--TAN-SIP",
            "CRPIX1": 16.5, "CRPIX2": 16.5, "CRVAL1": 0., "CRVAL2": 0.,
            "CD1_1": 0., "CD1_2": .01, "CD2_1": .01, "CD2_2": 0.,
            "A_ORDER": 2, "B_ORDER": 2, "A_2_0": .002, "B_0_2": -.001,
        })
        fits.PrimaryHDU(header=header).writeto(folder / (stem + ".wcs"))
        with patch.object(atlas, "OUT", root / "output"):
            atlas.build(folder.parent)
            catalog = json.loads((atlas.OUT / "catalog.json").read_text("utf8"))
        self.assertEqual(catalog["errors"], [])
        photo, = catalog["photos"]
        self.assertEqual(photo["singleExposure"], 10)
        grid = np.array(photo["vertices"]).reshape(atlas.GRID+1, atlas.GRID+1, 3)
        np.testing.assert_allclose(grid[atlas.GRID//2, atlas.GRID//2], [1., 0., 0.], atol=1e-8)
        # Rotated TAN: detector x drives declination and detector y drives right ascension.
        expected = np.array([1., np.deg2rad(.01*(16+.002*16**2)),
                             np.deg2rad(.01*(16-.001*16**2))])
        np.testing.assert_allclose(grid[-1, -1], expected / np.linalg.norm(expected), atol=1e-8)

    def test_catalog_and_version(self):
        objects = json.loads((ROOT / "web/messier.json").read_text("utf8"))
        self.assertEqual([r["name"] for r in objects], [f"M {i}" for i in range(1, 111)])
        version = (ROOT / "VERSION").read_text("utf8").strip()
        self.assertRegex(version, r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")
        self.assertIn(f"## {version} ", (ROOT / "CHANGELOG.md").read_text("utf8"))
        cli = subprocess.check_output([sys.executable, "atlas.py", "--version"], cwd=ROOT, text=True)
        self.assertEqual(cli.strip(), version)
