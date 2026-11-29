# Feuille de route

[English](ROADMAP.en.md)

## Suivi — Afficher les icônes Meta Quest et Google Cardboard dans le menu

- [x] Sur le bouton **Mode VR**, remplacer le texte visible par l’icône existante de **Meta Quest**. Sur le bouton **Google Cardboard**, utiliser l’icône existante de la visionneuse.
- [ ] Vérifier que chaque bouton ouvre le mode correspondant, au clic, au toucher et au clavier.
- [x] Donner à chaque bouton un nom accessible dans la langue de l’interface. En français, le lecteur d’écran annonce **Activer le mode Meta Quest** ou **Activer le mode Google Cardboard**.
- [x] Mettre à jour les étapes et les captures du manuel dans les deux langues pour que le lecteur puisse reconnaître chaque icône.

## Suivi — Vérifier le contenu du manuel selon ISO/IEC/IEEE 26514:2022

Le manuel de l’utilisateur doit respecter les exigences de contenu applicables de la norme **ISO/IEC/IEEE 26514:2022**, en français et en anglais. [Fiche officielle de la norme](https://www.iso.org/standard/77451.html)

- [ ] Relever les exigences de contenu dans le texte de la norme. Pour chacune, indiquer la section correspondante dans chaque manuel ou expliquer pourquoi elle ne s’applique pas à l’atlas.
- [x] Compléter les sections manquantes. Vérifier notamment les besoins propres à l’atlas, du premier lancement au dépannage d’une photo absente après l’importation.
- [x] Vérifier les deux versions du manuel avec la même grille. Consigner le résultat de la revue et corriger les écarts avant de clore le jalon.

Revue pratique selon Diátaxis dans les deux langues. Rubriques vérifiées — [tutoriel](web/manual/fr.html#first-photo), [guide illustré](web/manual/fr.html#cardboard), [référence](web/manual/fr.html#catalogues), [explication](web/manual/fr.html#placement), [dépannage](web/manual/fr.html#help). Le texte intégral de la norme reste nécessaire pour la revue formelle.


## Livré — Illustrer l’utilisation de Google Cardboard dans le manuel

- [x] À l’étape « Choisis **Google Cardboard** », ajouter une capture de l’atlas sur téléphone en mode paysage. Montrer le bouton qui ouvre ce mode.
- [x] Avant l’étape où le lecteur place son téléphone dans la visionneuse, montrer les deux vues du ciel, une pour chaque œil. Indiquer dans la légende où trouver **Quitter Cardboard** pour revenir à la carte.
- [x] Dans chaque version du manuel, utiliser des captures dans la langue du lecteur. Ajouter une courte légende et un texte de remplacement à chaque image. Vérifier que les boutons restent lisibles sur un écran de téléphone.

## Livré — Regrouper les catalogues dans une liste déroulante à cases à cocher

Le bouton **Catalogue** ouvre et ferme la liste. Elle contient une case pour **Mes observations** et une case par catalogue.

- [x] Cocher **Messier**, puis **NGC** sans rouvrir la liste. Les objets des deux catalogues s’affichent.
- [x] Fermer la liste, puis la rouvrir. Les deux cases restent cochées. Décocher **NGC** laisse **Messier** actif.
- [x] Au clavier, ouvrir la liste avec Entrée, atteindre une case avec Tab et la cocher avec Espace. Échap ferme la liste et ramène le focus au bouton **Catalogue**.

## Livré — Ajouter IC, LDN et Sharpless au menu Catalogue

| Préfixe | Nom du catalogue | Objets répertoriés |
| --- | --- | --- |
| **IC** | *Index Catalogue*, de John Dreyer | Complément au *New General Catalogue* (NGC). Il répertorie notamment des galaxies, des amas d’étoiles et des nébuleuses. [Référence IC (PDF)](https://gzhls.at/blob/ldb/8/a/b/3/af1a9c63b2e574f678d8cc6609601d2624fc.pdf) |
| **LDN** | *Lynds’ Catalogue of Dark Nebulae*, de Beverly T. Lynds (1962) | Nébuleuses obscures. Ces nuages de poussière masquent une partie de la lumière des étoiles et des nébuleuses situées derrière eux. [Notice du catalogue LDN (NASA)](https://heasarc.gsfc.nasa.gov/W3Browse/nebula-catalog/ldn.html) |
| **Sh2** ou **Sh 2** | Deuxième catalogue de Stewart Sharpless (1959) | Régions H II. Dans ces nébuleuses, des étoiles chaudes ionisent l’hydrogène et le gaz émet de la lumière. Dans **Sh2-155**, le **2** désigne le deuxième catalogue et **155** le numéro de l’objet. |

- [x] Dans **Catalogue**, proposer une case par catalogue. Cocher les trois cases affiche les trois catalogues ensemble.
- [x] Rechercher **IC 4617**, puis **LDN 1235**. Choisir chaque résultat pour centrer la carte sur l’objet.
- [x] Rechercher **Sh2-155**, puis **Sh 2-155**. Les deux recherches mènent au même objet.

## Suivi — Enrichir les annotations astrométriques de chaque photo Seestar

Le bouton **Astrométrie**, représenté par une règle dans un cercle et ancré dans le coin inférieur gauche de la photo, permet d’afficher ou de masquer les objets célestes connus dans le champ. Les annotations doivent permettre de répondre à deux questions : **quel est cet objet et où se trouve-t-il sur ma photo ?**

### Position et sélection des objets

- Utiliser la solution astrométrique **WCS de la photo** pour déterminer son champ et convertir les coordonnées célestes de chaque objet en position dans l’image. Si la calibration manque, afficher **« Résolution astrométrique requise »**.
- Séparer la reconnaissance du champ du choix des étiquettes. Une étoile peut servir à calibrer la photo sans recevoir de nom. Pour les annotations proposées, interroger le **catalogue Henry Draper (HD)** pour les étoiles et les **catalogues Messier, NGC et IC** pour les objets du ciel profond.
- En cas de forte densité, conserver en priorité l’étiquette de la cible photographiée. Pour les étoiles dont les noms se chevaucheraient, privilégier celle dont la magnitude cataloguée est la plus brillante, lorsque cette donnée est disponible. Afficher davantage de noms à mesure que le zoom libère de l’espace.
- Permettre de sélectionner un repère pour consulter son **nom, ses autres désignations, son type, ses coordonnées et le catalogue source**. Indiquer que le repère correspond à une position cataloguée, même lorsque l’objet est trop faible pour être discerné sur la photo.

### Représentation sur la photo

| Élément | Comportement attendu |
| --- | --- |
| **Étoile identifiée** | Centrer un petit anneau vert sur sa position et placer son identifiant à proximité. Garder l’anneau lisible au zoom. Son diamètre sert au repérage. |
| **Amas, galaxie ou nébuleuse** | Tracer un cercle correspondant à la taille angulaire cataloguée, ou une ellipse si les deux axes et l’angle de position sont connus. Si les dimensions manquent, utiliser un simple repère de position. |
| **Objet ayant plusieurs noms** | Afficher une seule étiquette par objet, par exemple **M13 · NGC 6205 · Amas d’Hercule**. Si une étoile distincte se projette au même endroit, conserver son propre repère et décaler son texte. |
| **Lignes de constellation** | Prévoir une commande indépendante. Tracer les segments à partir d’une source documentée. L’origine de la diagonale verte sur la photo de référence de M13 reste à confirmer. |
| **Zoom, rotation et déplacement** | Garder chaque repère sur le même point de la photo, y compris au zoom à deux doigts. Les contours des objets étendus grandissent avec l’image et les étiquettes restent lisibles. |

### Critères d’acceptation sur la photo de M13

- [x] **M13 / NGC 6205** reçoit un seul contour autour de l’amas. Son nom reste lisible malgré la présence d’un repère stellaire près du centre.
- [x] **NGC 6207** et **IC 4617** apparaissent à leurs positions respectives. Le contour de NGC 6207 est plus grand que celui d’IC 4617, conformément à leurs dimensions cataloguées.
- [ ] Les quatre étoiles de référence sont identifiables : **HD 151023** en haut à droite, **HD 151086** à gauche, **HD 150998** au centre gauche et **HD 150679** en bas de la photo.
- [x] Après un zoom ou une rotation, chaque anneau reste centré sur son étoile. Les contours de M13 et des deux galaxies suivent la même transformation que la photo.
- [x] Désactiver **Astrométrie** masque les annotations de la photo sélectionnée. Le réactiver les replace aux mêmes positions.

Cette page présente les améliorations prévues. Chaque ligne indique un objectif et une façon de vérifier le résultat.

| Horizon | Résultat recherché | Vérification |
| --- | --- | --- |
| Prochaine itération | Valider le parcours WebXR sur casque physique | Entrée et sortie VR, pointage d’une prise superposée et orientation de l’horizon |
| Vérifié par tests | Consolider la prise en charge des variantes de fichiers Seestar | Jeux d’essai synthétiques couvrant rotations, distorsions et solutions WCS externes |
| Catalogues intégrés | Ajouter NGC et Caldwell aux côtés de Messier | [Sources et mesures de chargement](docs/donnees-tierces.md) |

Le zoom et le suivi des mouvements ont été vérifiés par simulation. Les essais dans une visionneuse Cardboard et un casque Meta Quest physiques restent à faire.

Vérification sur deux photos du Seestar (0.5.1). La prise de NGC 6207 du 11 mai 2024 contient aussi IC 4617 et HD 151023. Les contours des deux galaxies ont été comparés dans l’atlas. Le repère commun d’IC 4617 garde les mêmes coordonnées sur les deux calques après zoom et rotation. Masquer les repères d’une photo conserve ceux de l’autre. Les quatre étoiles sont identifiées sur les deux champs réunis. Leur disposition sur une seule photo de référence reste à vérifier.

Version 0.5.0 — Les repères interactifs utilisent le champ calibré de chaque photo. Dans les trois prises de M 13 de la démonstration, NGC 6207 et HD 151023 sont hors champ. Pour vérifier ces deux repères sur une photographie, il faut une prise calibrée qui les inclut. Un test automatisé utilise aussi un champ élargi autour de M 13. Il retrouve les quatre étoiles HD et vérifie que NGC 6207 est plus grande qu’IC 4617.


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
