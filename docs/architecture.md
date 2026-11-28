# Architecture

[English](architecture.en.md)

Comment une photo trouve-t-elle sa place sur la carte ? Le programme lit ses coordonnées. Ces nombres donnent son adresse dans le ciel. Le navigateur utilise cette adresse pour dessiner la photo. Le tableau indique quel dossier sert à chaque étape.

| Emplacement | Responsabilité |
| --- | --- |
| `atlas.py` | Point d’entrée compatible avec les lanceurs existants |
| `src/atlas.py` | Scan, filtrage, association JPEG/FITS, projection WCS, serveur local |
| `solutions/` | Solution astrométrique identifiée par l’empreinte de l’image correspondante |
| `web/` | Interface bilingue, projection WebGL, contrôles et session WebXR |
| `web/stars/` | Secteurs stellaires et panorama distribués avec l’application |
| `web/atlas/` | Index et textures générés à partir de la collection personnelle |
| `tests/` | Vérifications sans collection privée ni service extérieur |

Le scanner parcourt le dossier fourni en lecture, écarte les sous-poses et recherche une calibration WCS. Astropy convertit les points du maillage en directions équatoriales. Le navigateur projette le fond progressif puis les prises, les repères et l’horizon. Le port USB redirigé permet au Quest d’accéder au serveur local.

Pour diagnostiquer une prise absente, commencer par le rapport d’importation, le nom du dossier et les mots-clés OBJECT, CTYPE, CRPIX et CRVAL du FITS. Une mire synthétique permet de partager un cas reproductible sans divulguer une observation personnelle.
