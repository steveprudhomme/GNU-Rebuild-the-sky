# Data credits

[Français](donnees-tierces.md)

Steve took the telescope photos. Other teams made the sky map behind them. The table names the people and organisations to credit when you use their work.

| Resource | Source and use |
| --- | --- |
| Local panorama, preview and JPEG tiles in `web/stars` | Axel Mellinger, University of Potsdam, distributed with Stellarium. Converted to greyscale and tiled. Stellarium records permission to modify and redistribute the image with attribution. |
| Star tiles in `web/stars/*.bin` | Positions and magnitudes from four Hipparcos–Gaia catalogues shipped with Stellarium. Credit to ESA’s Hipparcos and Gaia missions, Gaia DPAC and the Stellarium compilation team. |
| `objets.json` and `web/messier.json` | Identifiers, classifications and positions derived from the source collection’s Messier, NGC, IC, Caldwell and NexStar lists. |
| DSS2 plates | Digitized Sky Survey, STScI/NASA. CDS produced the colour composite and HiPS tiles. The browser requests tiles from ESA. |

GPL-3.0-only covers original software. Consult each provider’s terms before reusing its data separately. The repository includes all 136 atlas photographs by Steve Prud’Homme in `demo/atlas`. He retains the rights to these images. Other personal photos and cached DSS2 plates are excluded.

[Stellarium credits, sections 3 and 4](https://github.com/Stellarium/stellarium/blob/master/CREDITS.md) · [DSS2 properties and credits](https://cdn.skies.esac.esa.int/DSSColor/properties)

To reproduce the bundled tiles, run `python scripts/build_reference.py "C:/Program Files/Stellarium"`. Use `--output` to compare results in a separate folder.

NGC and Caldwell positions come from the MyWorks tables NGCObjects.xls and CaldwellObjects.xls. Right ascension is converted from hours to degrees. The browser downloads each JSON file once per visit.

Per-photo star markers use 10,384 entries from the MyWorks NexStar 5 & 8 Star List. Markers use catalogue positions and the image WCS. They do not confirm a detection in the image.

Measured on this Windows PC with a local HTTP server. After one warm-up read, the median of ten downloads including JSON decoding in Python was 6.28 ms for NGC (7,840 entries, 662,084 bytes) and 0.87 ms for Caldwell (109 entries, 9,074 bytes). Internet loading time depends on the connection.

[Oculus / Google Cardboard · Simple Icons 9.0.0 (CC0)](https://github.com/simple-icons/simple-icons/tree/9.0.0/icons)

Positions, sizes and position angles come from the Stellarium 3.23 standard deep-sky catalogue. Constellation lines use HIP pairs from its modern sky culture. Star positions, V magnitudes and HD identifiers come from the Hipparcos catalogue (ESA, I/239). Additional IC menu entries come from MyWorks/ICObjects.xls. HD coverage is limited to HD stars cross-identified in Hipparcos.

[Stellarium](https://github.com/Stellarium/stellarium) · [Hipparcos I/239](https://cdsarc.cds.unistra.fr/viz-bin/cat/I/239)
