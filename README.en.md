# GNU Rebuild The Sky

Turn the final images from your Seestar S50 into a 3D sky atlas. Compare observations from different nights at the position, orientation and scale of each calibrated image.

Free, open-source software under the [GNU General Public License version 3 only (GPL-3.0-only)](LICENSE). The atlas covers stars and deep-sky objects. The importer excludes the Sun, the Moon and planets.

[Explore the demo](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/?lang=en) · [Read the handbook](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/en.html) · [PDF handbook](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/manual-en.pdf) · [Français](README.md)

![Two observations of the Andromeda Galaxy (M 31) overlap in the atlas. Turquoise outlines mark the field of each image.](web/manual/m31-atlas-en.jpg)

## Try the demo

Explore Steve Prud’Homme’s 136 photographs of 92 targets. Start at Polaris, then choose **M 31** under **My observations**. Click where the images overlap to bring each exposure to the front. Open **Layers** and adjust the photo opacity to compare their fields.

## Features

- Import final images from your Seestar folder. Their sky calibration (WCS) gives the sky position of each pixel.
- Read the date and exposure time. Show markers on a calibrated image to identify stars and other objects in its field.
- Combine the Messier, NGC, IC, Caldwell, LDN and Sharpless (Sh2) catalogues. Show the grid, the horizon for Laval or the constellation lines.
- Explore with a mouse, a touchscreen, Google Cardboard or Meta Quest. Show online DSS2 sky imagery or turn off the backgrounds to leave unphotographed areas black.

## Start with your own photos

**Requirements.** For the demo, use a browser with WebGL and an Internet connection. To import images on Windows, install Python 3.11 or later and locate your final observations. The launcher installs NumPy, Astropy and Pillow. Allow room in the project folder for the atlas images. The space you need depends on your collection. [Dependency versions](requirements.txt)

1. [Download the project ZIP](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/archive/refs/heads/main.zip) and extract it.
2. If your observations are in `E:\MyWorks`, double-click **Lancer.cmd**. For a different folder, open PowerShell in the project folder and adapt this command.

   ```powershell
   .\Lancer.cmd --source "F:\MyWorks" --lang en
   ```

3. Keep the launcher window open. In the atlas, choose a target under **My observations**. If your browser does not open, [open the local atlas](http://localhost:8765).

Choose **English** or **Français** in the header. The browser remembers your choice. To learn the controls, open **?**, then choose **Handbook**. [User guide and Meta Quest USB setup](docs/utilisation.en.md)

## Development status

Version **0.6.1** is part of the 0.x development series. Milestones follow verified features, with no announced release schedule. Zoom and motion tracking have been tested in simulation. **Planned tests** cover physical Meta Quest headsets and Cardboard viewers. An image needs sky calibration before it can be placed to scale. If a photo is missing, open **?** and choose **Import report**. [Current version](VERSION) · [Changelog](CHANGELOG.en.md) · [Roadmap](ROADMAP.en.md)

## Documentation and community

- To ask a question or report a bug, include the version and the command you used or the import message. [Project issues](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues)
- To propose a fix or an improvement, read the [contribution guide](CONTRIBUTING.en.md), [writing standards](docs/redaction/README.en.md) and [code of conduct](CODE_OF_CONDUCT.en.md).
- For a confidential report, follow the [security policy](SECURITY.en.md). [Maintainers](MAINTAINERS.en.md)
- For image placement and rendering details, see the [architecture guide](docs/architecture.en.md). [Automated checks](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml)
- Imported photographs belong to their rights holders. Reference images and catalogues have their own terms. [Data credits and third-party terms](docs/donnees-tierces.en.md)
