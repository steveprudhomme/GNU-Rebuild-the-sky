# Feuille de route

[English](ROADMAP.en.md)

Cette page présente les améliorations prévues. Chaque ligne indique un objectif et une façon de vérifier le résultat.

| Horizon | Résultat recherché | Vérification |
| --- | --- | --- |
| Prochaine itération | Valider le parcours WebXR sur casque physique | Entrée et sortie VR, pointage d’une prise superposée et orientation de l’horizon |
| Vérifié par tests | Consolider la prise en charge des variantes de fichiers Seestar | Jeux d’essai synthétiques couvrant rotations, distorsions et solutions WCS externes |
| Catalogues intégrés | Ajouter NGC et Caldwell aux côtés de Messier | [Sources et mesures de chargement](docs/donnees-tierces.md) |

Le zoom et le suivi des mouvements ont été vérifiés par simulation. Les essais dans une visionneuse Cardboard et un casque Meta Quest physiques restent à faire.

## Fonctions réalisées dans la version 0.4.0

| Fonction | Comment la vérifier |
| --- | --- |
| Zoom à deux doigts | Sur un téléphone et sur une tablette, écarter deux doigts pour agrandir un objet, puis les rapprocher pour réduire l’image. Lever un doigt et continuer à déplacer le ciel avec l’autre. |
| Rapport d’importation | Ouvrir le menu **?** (Aide), puis **Rapport d’importation**. Vérifier que le rapport de la dernière importation s’affiche. |
| Bouton du manuel | Ouvrir **?**. Le lien **Manuel** a la même forme que les autres boutons du menu. Appuyer dessus ou le sélectionner au clavier et appuyer sur Entrée pour ouvrir le manuel. |
| Réalité virtuelle avec Google Cardboard | Sur un téléphone compatible, activer **Google Cardboard**. Placer le téléphone dans la visionneuse. Vérifier que chaque œil voit sa propre vue du ciel et que tourner la tête déplace la vue. Quitter ce mode et retrouver la carte du ciel. |

## Fonctions réalisées dans la version 0.3.0

| Fonction | Résultat à vérifier |
| --- | --- |
| Temps de pose | Sous le nom de l’objet et la date, afficher la durée totale de la photo et la durée d’une pose. Exemple pour 270 poses de 10 secondes : « 45 min au total · 10 s par pose ». Si une durée manque, l’indiquer. |
| Catalogues NGC et Caldwell | Rechercher et centrer un objet par son identifiant dans chacun des deux catalogues. |
| Choix de plusieurs catalogues | Dans **Catalogue**, proposer une case à cocher pour Messier, NGC et Caldwell. Cocher NGC et Caldwell affiche les deux. Décocher NGC laisse Caldwell visible. |
| Degrés sur la grille céleste | Chaque méridien affiche son ascension droite en degrés (0°, 15°, 30°…). Chaque parallèle affiche sa déclinaison (−10°, 0°, +10°…). Les valeurs apparaissent et disparaissent avec les lignes correspondantes. |
| Commandes dans **Calques** | Regrouper **Méridiens**, **Parallèles**, **Horizon** et **Opacité des photos S50** dans ce menu. Retirer les trois premiers boutons de la barre du haut et déplacer le curseur d’opacité depuis la liste des photos. |
| Aide et crédits | Un bouton **?**, nommé **Aide** pour les lecteurs d’écran, ouvre **Manuel**, **Licences** et **À propos**. **Licences** explique la licence du logiciel et les conditions des photos et des cartes. **À propos** indique l’auteur Steve Prud’Homme, la version et l’année. |
| Astrométrie de chaque image | Ajouter à chaque photo un bouton **Astrométrie** dont l’icône représente une règle dans un cercle. L’activer superpose les repères et les noms des objets à leur position sur cette photo, comme sur Astrometry.net. Le désactiver masque ses annotations. |

Les jalons suivent les fonctionnalités validées. La portée actuelle est la reconstruction du ciel profond et stellaire photographié avec le Seestar S50.
