"""Reconstruire les tuiles de référence depuis une installation de Stellarium. / Build reference tiles from Stellarium."""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def build_stars(stellarium, output):
    records = np.dtype(dict(names=["xyz", "mag"], formats=[("<i4", (3,)), "<i2"],
                            offsets=[8, 34], itemsize=48))
    groups = []
    files = sorted((stellarium / "stars/hip_gaia3").glob("stars_[0-3]_0v*.cat"))
    if len(files) != 4:
        raise ValueError("Quatre catalogues Stellarium hip_gaia3 de type Star1 sont requis. / Four Stellarium hip_gaia3 Star1 catalogues are required.")
    for path in files:
        data = path.read_bytes()
        level = int.from_bytes(data[16:20], "little")
        offset = 28 + 4 * (20 * 4 ** level + 1)
        stars = np.frombuffer(data, dtype=records, offset=offset)
        xyz = stars["xyz"].astype(float) / 2e9
        if not np.allclose(np.linalg.norm(xyz, axis=1), 1, atol=1e-5):
            raise ValueError(f"Coordonnées stellaires invalides / Invalid star coordinates: {path.name}")
        groups.append(np.column_stack((xyz[:, 0], xyz[:, 2], xyz[:, 1], stars["mag"] / 1000)))
    stars = np.vstack(groups)
    ra = np.degrees(np.arctan2(stars[:, 2], stars[:, 0])) % 360
    dec = np.degrees(np.arcsin(stars[:, 1]))
    for layer, (nx, low, high) in enumerate([(4, -20, 6.5), (12, 6.5, 8.5), (36, 8.5, 30)]):
        ny = nx // 2
        cell = (ra * nx / 360).astype(int) + nx * np.clip(((dec + 90) * ny / 180).astype(int), 0, ny - 1)
        keep = (stars[:, 3] >= low) & (stars[:, 3] < high)
        for index in np.unique(cell[keep]):
            stars[keep & (cell == index)].astype("<f4").tofile(output / f"{layer}-{index}.bin")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stellarium", type=Path)
    parser.add_argument("--output", type=Path, default=ROOT / "web/stars")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    build_stars(args.stellarium, args.output)
    with Image.open(args.stellarium / "textures/milkyway.png") as image:
        sky = image.convert("L")
    if sky.size != (2048, 1024):
        raise ValueError("Le panorama attendu mesure 2048 × 1024 pixels. / Expected panorama size: 2048 × 1024 pixels.")
    preview = sky.copy()
    preview.thumbnail((1024, 512))
    preview.point(lambda x: min(255, 8 + 1.7 * x)).save(args.output / "panorama.jpg", quality=92)
    sky = sky.point(lambda x: min(255, 8 + 1.7 * x))
    for y in range(2):
        for x in range(4):
            tile = sky.crop((512*x, 512*y, 512*(x+1), 512*(y+1)))
            tile.save(args.output / f"diffuse-{x}-{y}.jpg", quality=93)


if __name__ == "__main__":
    main()
