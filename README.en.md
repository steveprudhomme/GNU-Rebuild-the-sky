# GNU Rebuild The Sky

[Français](README.md)

Want to try the telescope photos? Open **?**, then choose **Handbook**. Start with the activity about Polaris. [Read the handbook for beginners](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/en.html)

[![Verification checks](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml/badge.svg)](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml)

Rebuild the part of the sky you photographed with a Seestar S50. The atlas uses each image’s sky coordinates, scale and orientation. Explore on a screen or in a VR headset.

## Explore the online demo

[Open the interactive sky atlas](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/?lang=en) in your browser. Explore all 136 Seestar S50 photographs in Steve Prud’Homme’s atlas, covering 92 targets. Start at Polaris, then select M 31 to compare two exposures. In Meta Quest Browser, open the same link and select **VR mode**.

## Start on Windows

Install Python 3.11 or later. Double-click **Lancer.cmd** to import your final images from `E:\MyWorks`. For a different folder, run the following commands from the project directory.

```sh
python -m pip install -r requirements.txt
python atlas.py --source "F:/MyWorks" --lang en
```

Open http://localhost:8765. Select **English** in the header. The browser remembers your choice. Choose a target, then adjust **S50 photo opacity** to compare overlapping images. Under **Catalogue**, select Messier, NGC or Caldwell. You can combine all three. Online DSS2 imagery uses an Internet connection. You can disable it in **Layers**.

## Documentation

- [User guide and Meta Quest setup](docs/utilisation.en.md)
- [Architecture](docs/architecture.en.md) and [data credits](docs/donnees-tierces.en.md)
- [Contribution guide](CONTRIBUTING.en.md) and [writing standards](docs/redaction/README.en.md)
- [Release notes](CHANGELOG.en.md), [roadmap](ROADMAP.en.md) and [maintainers](MAINTAINERS.en.md)
- [Code of conduct](CODE_OF_CONDUCT.en.md) and [security reports](SECURITY.en.md)

The original code uses GPL-3.0-only. Imported photographs belong to their rights holders. The VERSION file gives the current release number. [Full licence](LICENSE.md)

## Help and feedback

For questions about importing images or using the atlas, open a [project issue](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues). Include the software version and the name of the control or import message. For confidential reports, follow the [security policy](SECURITY.en.md).
