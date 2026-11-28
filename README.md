# GNU Rebuild The Sky

[English](README.en.md)

Pour découvrir les photos du télescope, ouvrez **?**, puis choisissez **Manuel**. Commencez par l’activité sur Polaris. [Lire le manuel pour débuter](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/fr.html)

[![Vérifications](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml/badge.svg)](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml)

GNU Rebuild The Sky replace vos photos du ciel profond sur une voûte 3D en respectant le champ et l’orientation de chaque prise du Seestar S50. Explore the sky on screen or in a Meta Quest headset, find your way with Polaris and the Messier catalogue, and adjust photo opacity to see how your observations overlap against the detailed sky background.

## Explorer la démo en ligne

[Ouvrez l’atlas céleste interactif](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/?lang=fr) dans votre navigateur. Explorez les 136 photographies de l’atlas, réparties entre 92 cibles et prises par Steve Prud’Homme avec son Seestar S50. Partez de Polaris, puis choisissez M 31 pour comparer deux prises. Dans le navigateur Meta Quest, ouvrez le même lien et choisissez **Mode VR**.

## Démarrer

Sous Windows, installez Python 3.11 ou plus récent et double-cliquez sur **Lancer.cmd**. Par défaut, le programme lit `E:\MyWorks`. Pour choisir un autre dossier, utilisez la ligne de commande.

```sh
python -m pip install -r requirements.txt
python atlas.py --source "F:/MyWorks"
```

Ouvrez http://localhost:8765. Choisissez Français ou English dans l’en-tête, puis sélectionnez une observation. Le navigateur mémorise la langue. Le curseur d’opacité et les clics sur les zones communes permettent de comparer les prises. Dans **Catalogue**, cochez Messier, NGC ou Caldwell. Vous pouvez combiner les trois. Le fond photographique DSS2 utilise Internet et peut être désactivé dans Calques.

## Documentation

- [Règles de rédaction et ressources](docs/redaction/README.md)

- [Utilisation, commandes et connexion du Meta Quest](docs/utilisation.md)
- [Architecture, données et chaîne de rendu](docs/architecture.md)
- [Proposer une contribution et exécuter les tests](CONTRIBUTING.md)
- [Versions](CHANGELOG.md) · [Feuille de route](ROADMAP.md) · [Équipe](MAINTAINERS.md)
- [Code de conduite](CODE_OF_CONDUCT.md) · [Signaler un problème de sécurité](SECURITY.md)

## Licence

Le code original est distribué sous **GPL-3.0-only**. Le fichier VERSION contient la version courante. Les données astronomiques et images de référence sont attribuées séparément. Les photographies importées appartiennent à leurs titulaires. [Présentation française de la licence](LICENSE.fr.md) · [Licence intégrale](LICENSE.md) · [Crédits et données tierces](docs/donnees-tierces.md)

## Aide et signalements

Pour une question sur l’importation ou l’atlas, ouvrez un [ticket du projet](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues). Indiquez la version du logiciel et le nom de la commande ou le message d’importation. Pour un signalement confidentiel, suivez la [procédure de sécurité](SECURITY.md).
