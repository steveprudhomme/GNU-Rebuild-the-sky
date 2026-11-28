# Architecture

[Français](architecture.md)

How does a photo land on the map? The program reads the photo’s sky coordinates. Think of these numbers as its address in the sky. The browser uses that address to draw it. The table shows where each part of this work happens.

| Location | Purpose |
| --- | --- |
| `atlas.py` | Entry point for existing launchers |
| `src/atlas.py` | Scans and filters files, pairs JPEG and FITS files, projects images with WCS and serves the atlas locally |
| `solutions/` | Astrometric solution keyed by the image hash |
| `web/` | Bilingual interface, WebGL renderer, controls and WebXR session |
| `web/stars/` | Bundled star sectors and panorama |
| `web/atlas/` | Index and textures generated from personal exposures |
| `tests/` | Checks that run without a private collection or an external service |

The scanner reads the observation folder, skips sub-exposures and looks for a WCS calibration. Astropy converts grid points to equatorial directions. The browser draws the progressive background, exposures, markers and horizon. USB port forwarding lets the Quest reach the local server.

For a missing exposure, check the import report, folder name and FITS keywords OBJECT, CTYPE, CRPIX and CRVAL. Use a synthetic test image to share a reproducible case without sharing personal observations.
