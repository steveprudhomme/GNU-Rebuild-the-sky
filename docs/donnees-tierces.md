# Provenance des données

[English](donnees-tierces.en.md)

Steve a pris les photos au télescope. D’autres équipes ont créé la carte qui apparaît derrière elles. Le tableau indique qui citer lorsque vous utilisez leur travail.

| Ressource | Provenance et usage |
| --- | --- |
| Panorama local, aperçu et tuiles JPEG de `web/stars` | Panorama d’Axel Mellinger, Université de Potsdam, distribué avec Stellarium. Adapté en niveaux de gris et découpé en tuiles. Stellarium indique une autorisation de modification et de redistribution avec attribution de l’image originale. |
| Tuiles stellaires de `web/stars/*.bin` | Positions et magnitudes extraites des quatre catalogues Hipparcos–Gaia fournis avec Stellarium. Crédits aux missions ESA Hipparcos et Gaia, au consortium Gaia DPAC et à l’équipe Stellarium pour la compilation. |
| `objets.json` et `web/messier.json` | Identifiants, classifications et positions dérivés des tables Messier, NGC, IC, Caldwell et des listes NexStar de la collection source. |
| Plaques DSS2 | Digitized Sky Survey, STScI/NASA. Composition et tuilage HiPS par le CDS. Consultation à la demande depuis le miroir ESA. |

L’indication GPL du logiciel porte sur le code original. Pour réutiliser séparément une ressource tierce, consulter les indications du producteur. Le dossier `demo/atlas` contient les 136 photographies de l’atlas de Steve Prud’Homme. Il conserve les droits sur ces images. Les autres prises personnelles et les copies des plaques DSS2 restent en dehors du dépôt.

[Crédits Stellarium, sections 3 et 4](https://github.com/Stellarium/stellarium/blob/master/CREDITS.md) · [DSS2, propriétés et crédits](https://cdn.skies.esac.esa.int/DSSColor/properties)

Pour reproduire les tuiles depuis les fichiers de Stellarium, exécuter `python scripts/build_reference.py "C:/Program Files/Stellarium"`. Utiliser `--output` pour comparer les résultats dans un dossier distinct.

Les positions NGC et Caldwell proviennent des tables NGCObjects.xls et CaldwellObjects.xls de MyWorks. L’ascension droite est convertie des heures en degrés. Le navigateur charge chaque fichier JSON une fois par visite.

Les repères stellaires proviennent des 10 384 entrées de la liste NexStar 5 & 8 de MyWorks. Les positions utilisent le catalogue et le WCS de la photo. Un repère ne confirme pas une détection dans l’image.

Mesure sur ce PC sous Windows, avec un serveur HTTP local. Après une lecture initiale, la médiane de dix téléchargements avec lecture du JSON en Python était de 6,28 ms pour NGC (7 840 entrées, 662 084 octets) et de 0,87 ms pour Caldwell (109 entrées, 9 074 octets). Le temps sur Internet dépend de la connexion.

[Oculus / Google Cardboard · Simple Icons 9.0.0 (CC0)](https://github.com/simple-icons/simple-icons/tree/9.0.0/icons)

Les positions, dimensions et angles des objets proviennent du catalogue standard 3.23 de Stellarium. Les lignes utilisent les paires HIP de la culture moderne de Stellarium. Les positions, magnitudes V et identifiants HD proviennent du catalogue Hipparcos (ESA, I/239). Le menu IC inclut aussi les entrées supplémentaires de MyWorks/ICObjects.xls. Le calque HD couvre les étoiles HD identifiées dans Hipparcos.

[Stellarium](https://github.com/Stellarium/stellarium) · [Hipparcos I/239](https://cdsarc.cds.unistra.fr/viz-bin/cat/I/239)
