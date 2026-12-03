# GNU Rebuild The Sky

Transformez les photos finales de votre Seestar S50 en un atlas du ciel en 3D. Comparez vos observations d’une nuit à l’autre en conservant la position, l’orientation et l’échelle de chaque image calibrée.

Logiciel libre et gratuit sous [GNU GPL version 3 uniquement (GPL-3.0-only)](LICENSE). L’atlas couvre les étoiles et les objets du ciel profond. Le Soleil, la Lune et les planètes sont exclus de l’importation.

[Explorer la démo](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/?lang=fr) · [Lire le manuel](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/fr.html) · [Manuel PDF](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/manual-fr.pdf) · [English](README.en.md)

![Deux observations de la galaxie d’Andromède (M 31) se recouvrent dans l’atlas. Les cadres turquoise délimitent chaque prise.](web/manual/m31-atlas-fr.jpg)

## Essayer la démo

Explorez les 136 photos de Steve Prud’Homme, réparties entre 92 cibles. Partez de Polaris, puis choisissez **M 31** dans **Mes observations**. Cliquez dans la zone où les photos se recouvrent pour faire passer chaque prise au premier plan. Dans **Calques**, réglez l’opacité pour comparer les deux champs.

## Fonctionnalités

- Importez les photos finales de votre dossier Seestar. Leur calibration astrométrique (WCS) relie les pixels à leur position dans le ciel.
- Lisez la date et le temps de pose. Affichez les repères sur une photo calibrée pour identifier les étoiles et les objets du champ.
- Combinez les catalogues Messier, NGC, IC, Caldwell, LDN et Sharpless (Sh2). Affichez la grille, l’horizon de Laval ou les lignes de constellation.
- Explorez le ciel à la souris, au toucher ou avec les modes Google Cardboard et Meta Quest. Affichez le fond photographique DSS2 en ligne ou masquez les fonds pour retrouver un ciel noir hors des prises.

## Démarrer avec vos photos

**Prérequis.** Pour la démo, utilisez un navigateur avec WebGL et une connexion Internet. Pour l’importation sous Windows, installez Python 3.11 ou plus récent et préparez le dossier des observations finales. Le lanceur installe NumPy, Astropy et Pillow. Prévoyez de l’espace dans le dossier du projet pour les images de l’atlas. Le volume dépend de votre collection. [Versions des dépendances](requirements.txt)

1. [Téléchargez le projet au format ZIP](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/archive/refs/heads/main.zip) et extrayez-le.
2. Si vos observations sont dans `E:\MyWorks`, double-cliquez sur **Lancer.cmd**. Pour un autre dossier, ouvrez PowerShell dans le dossier du projet et adaptez cette commande.

   ```powershell
   .\Lancer.cmd --source "F:\MyWorks"
   ```

3. Gardez la fenêtre du lanceur ouverte. Dans l’atlas, choisissez une cible sous **Mes observations**. Si le navigateur ne s’ouvre pas, [ouvrez l’atlas local](http://localhost:8765).

Dans l’en-tête, choisissez **Français** ou **English**. Le navigateur mémorise la langue. Pour découvrir les commandes, ouvrez **?**, puis **Manuel**. [Guide d’utilisation et connexion du Meta Quest par USB](docs/utilisation.md)

## État du développement

La version **0.6.1** fait partie de la série de développement 0.x. Les jalons suivent les fonctionnalités validées, sans calendrier fixe annoncé. Le zoom et le suivi des mouvements ont été vérifiés par simulation. **Essais prévus** sur casque Meta Quest et visionneuse Cardboard physiques. Une prise sans calibration ne peut pas être placée à l’échelle. Consultez **?** puis **Rapport d’importation** si une photo manque. [Version courante](VERSION) · [Journal des modifications](CHANGELOG.md) · [Feuille de route](ROADMAP.md)

## Documentation et communauté

- Pour poser une question ou signaler un bogue, indiquez la version et la commande utilisée ou le message d’importation. [Tickets du projet](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues)
- Pour proposer un correctif ou une amélioration, consultez le [guide de contribution](CONTRIBUTING.md), les [règles de rédaction](docs/redaction/README.md) et le [code de conduite](CODE_OF_CONDUCT.md).
- Pour un signalement confidentiel, suivez la [procédure de sécurité](SECURITY.md). [Équipe de maintenance](MAINTAINERS.md)
- Pour comprendre le placement des photos et la chaîne de rendu, consultez l’[architecture](docs/architecture.md). [Vérifications automatiques](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/actions/workflows/ci.yml)
- Les photos importées appartiennent à leurs titulaires. Les images de référence et les catalogues ont leurs propres conditions. [Présentation française de la licence](LICENSE.fr.md) · [Crédits et données tierces](docs/donnees-tierces.md)
