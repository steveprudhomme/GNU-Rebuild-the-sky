# Guide d’utilisation

[English](utilisation.en.md)

Vous découvrez l’atlas ? Commencez par le manuel. Revenez ici pour importer vos photos, brancher un casque par câble USB ou comprendre comment le logiciel place les images. [Lire le manuel pour débuter](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/fr.html)

## Importer ses observations

1. Installez Python 3.11 ou plus récent sur le PC.
2. Double-cliquez sur **Lancer.cmd**. Le lanceur installe les dépendances manquantes et parcourt `E:\MyWorks`.
3. Lorsque l’atlas s’ouvre à http://localhost:8765, choisissez une cible sous **Mes observations**. Gardez la fenêtre du serveur ouverte.
4. Après un ajout de photos, relancez le programme et actualisez la page.

Pour utiliser un autre disque, exécutez `Lancer.cmd --source "F:\MyWorks"`. Pour les messages de console en anglais, ajoutez `--lang en`.
Choisissez **Français** ou **English** dans l’en-tête. Le changement recharge la page. Le navigateur mémorise votre choix.

## Explorer

Sélectionner une cible pour cadrer ses photos. Glisser pour tourner la voûte et utiliser la molette ou les boutons + et − pour changer le champ angulaire. Les flèches fonctionnent lorsque la voûte a le focus. Recentrer ramène à la prise choisie. Pour une cible photographiée plusieurs fois, le menu de date et de durée permet de choisir la prise affichée au premier plan. Les autres champs apparaissent à leur propre position.

Le curseur **Opacité des photos S50**, dans **Calques**, règle toutes les prises de 0 % (masquées) à 100 % (opaques). Cliquer ou toucher une photo sur la voûte la place au premier plan en conservant le cadrage. Dans une zone commune, des clics successifs font défiler les prises superposées. Glisser continue à faire tourner le ciel. En VR, viser la photo et utiliser la sélection de la manette.

L’horizon artificiel indique l’altitude zéro à Laval (45,57° N, 73,68° O), à l’heure actuelle du PC. C’est un repère approximatif, sans réfraction ni précession de date. Les photos sous l’horizon restent consultables. Le bouton Horizon masque ou montre le trait. Dans **Calques**, régler le fond de référence à 0 % et désactiver les photographies HD DSS2 pour retrouver les zones non photographiées en noir.

## Explorer avec un Meta Quest

Pour l’atlas public, ouvrez son adresse dans le navigateur du casque. Choisissez une cible. Choisissez l’icône du casque Meta Quest.

Pour utiliser les photos sur votre PC, reliez le casque par câble USB.

1. Démarrez l’atlas sur votre PC.
2. Installez Android SDK Platform-Tools sur le PC.
3. Si le PC ne trouve pas `adb.exe`, ajoutez son dossier au PATH.
4. Activez le mode développeur du casque.
5. Branchez un câble USB de données.
6. Autorisez le débogage quand le casque le demande.
7. Sur le PC, lancez **Connecter-Quest.cmd**.
8. Dans le navigateur du casque, ouvrez http://localhost:8765.
9. Choisissez une cible.
10. Choisissez l’icône du casque Meta Quest.

Le script relie le port 8765 avec `adb reverse tcp:8765 tcp:8765`. Devant vous se trouve l’azimut choisi (la direction le long de l’horizon). Levez ou baissez la tête selon la hauteur indiquée. La voûte garde les tailles angulaires. Pour changer de cible, quittez la vue immersive par le menu du casque.

[Aide officielle Meta sur la connexion USB](https://developers.meta.com/vr/documentation/web/browser-remote-debugging/)

## Importation et géométrie

Le logiciel associe chaque image JPEG finale au fichier astronomique FITS du même nom. Les dossiers de sous-poses, vignettes, galeries exportées et vidéos sont écartés. L’identité de la cible est recherchée dans le champ OBJECT et le nom de l’empilement. Le catalogue embarqué reprend les types des tables Messier, NGC, IC, Caldwell et des listes stellaires présentes dans MyWorks. Il admet aussi les identifiants LDN, Sh2, HD, HIP et SAO. Les étoiles, systèmes multiples et astérismes sont admis. Une cible inconnue est écartée. La sélection porte sur la cible déclarée de la prise.

Le système de coordonnées WCS relie chaque pixel à une position dans le ciel. Le logiciel cherche cette solution dans le FITS, puis dans un fichier `.wcs` associé ou dans `site/data/solved`. La projection utilise Astropy et un maillage de 6 × 6 cellules par photo pour représenter l’orientation, l’échelle et les distorsions SIP. La correspondance entre lignes JPEG et lignes FITS suit celle mesurée sur les fichiers Seestar de ce répertoire. Un FITS final sans JPEG reçoit un rendu de visualisation. Une prise sans solution apparaît au rapport d’importation.

Le dossier solutions contient le recalage d’une prise de NGC 6888, identifié par l’empreinte SHA-256 du JPEG. Son champ a été recalé sur les étoiles d’une autre prise résolue de la même session. Sur 185 étoiles de contrôle indépendantes de l’ajustement final, l’écart médian est de 0,51 pixel et le 95e centile de 0,94 pixel ou moins. Cette mesure caractérise l’accord relatif des deux prises.

L’application écrit les textures et l’index dans web/atlas, dans le dossier du projet. Tous les traitements d’images sont locaux.

## Fond de référence et coordonnées célestes

Le panorama bleu-gris couvre les deux hémisphères. Les photos du Seestar apparaissent en couleur, dans un cadre turquoise. Le curseur règle uniquement la luminosité du fond. Les boutons **Méridiens** et **Parallèles** se trouvent dans **Calques**, avec **Horizon**. Les méridiens (1 h d’ascension droite) et les parallèles (10° de déclinaison) se règlent indépendamment. Ces calques suivent les coordonnées équatoriales de l’atlas sur écran et en VR.

À l’ouverture et après actualisation, l’atlas se centre sur Polaris si sa prise est disponible. **Recentrer** revient à la cible sélectionnée. Pour Polaris, le centrage utilise les coordonnées de l’étoile. **Repérer Polaris** montre la prise du S50 avec un cercle doré à la position Hipparcos de l’étoile (HIP 11767). Les méridiens convergent au pôle céleste J2000. La séparation avec Polaris est visible dans ce champ.

Le fond progressif commence par un aperçu du panorama photographique d’Axel Mellinger (Université de Potsdam), distribué avec Stellarium. Les secteurs visibles chargent ensuite les tuiles du panorama à sa résolution native de 2048 × 1024. Les 586 525 entrées stellaires du catalogue Hipparcos–Gaia livré avec Stellarium sont réparties en 728 petits fichiers par direction et par magnitude. Le navigateur dessine les étoiles à la résolution d’affichage. En zoomant, il charge les étoiles plus faibles. Les tuiles stellaires inutilisées sont libérées après 15 secondes. Les données sont incluses pour une utilisation hors ligne après installation.

[Crédit du panorama, section 4.4](https://github.com/Stellarium/stellarium/blob/master/CREDITS.md) · [Format des catalogues Stellarium](https://github.com/Stellarium/stellarium/blob/master/guide/app_star_catalogue.tex)

## Catalogue Messier

Dans **Catalogue**, cochez Messier, NGC, Caldwell, IC, LDN ou Sh2. Vous pouvez choisir plusieurs listes. Cherchez un numéro ou un nom. Choisissez un objet pour le centrer. Décochez sa case pour masquer un catalogue. **Mes observations** ajoute vos photos à la liste.

## Photographies du ciel de référence en haute résolution

Dans **Calques**, **Photographies HD DSS2 en ligne** active les images du Digitized Sky Survey (STScI/NASA, composition en couleur et tuilage par le CDS). Dans un champ de 40° ou moins, le navigateur demande au miroir de l’ESA les tuiles HiPS équatoriales visibles, de 512 × 512 pixels. Il choisit le niveau de détail en fonction du zoom et de la hauteur de la vue. Trois téléchargements de plaques au maximum sont simultanés. Les nouvelles tuiles se dessinent sous les photos du Seestar à mesure de leur réception. La résolution maximale du relevé est d’environ 0,8 seconde d’arc par pixel. Le rendu bleu-gris et les cadres turquoise distinguent le relevé des observations personnelles.

Pour une utilisation entièrement hors ligne, décocher cette option. Le panorama local et les étoiles s’affichent aussi pendant le téléchargement ou lorsque le serveur DSS2 est indisponible. Le navigateur ne transmet au serveur de tuiles que les requêtes pour les secteurs consultés.

[Propriétés, crédits et origine des plaques DSS2](https://cdn.skies.esac.esa.int/DSSColor/properties) · [Standard HiPS de l’IVOA](https://www.ivoa.net/documents/HiPS/20170519/REC-HIPS-1.0-20170519.pdf)

Sur un téléphone ou une tablette, écartez deux doigts pour agrandir la carte. Rapprochez-les pour réduire le zoom. Dans **? (Aide)**, **Manuel** ouvre les activités et **Rapport d’importation** présente les résultats. Pour Google Cardboard, ouvrez la démonstration HTTPS sur un téléphone en mode paysage. Appuyez sur **Google Cardboard**, choisissez **Suivre les mouvements**, autorisez les mouvements et placez le téléphone dans la visionneuse. Appuyez sur **Quitter Cardboard** pour revenir.

Sur ordinateur, sélectionne une photo. Pour voir ses repères, active la règle sur la photo. Choisis ensuite l’icône Cardboard. Chaque œil montre le champ choisi avec ses repères. Maintiens le bouton gauche de la souris et fais glisser le ciel. La molette change le zoom. Échap quitte Cardboard. Sur téléphone, tu peux aussi glisser le doigt si le suivi des mouvements est indisponible.

Sur iPhone, ouvre Cardboard avec une photo sélectionnée. La photo reste au centre pendant que tu tournes le téléphone. Une fois le téléphone en position, touche **Suivre les mouvements** pour explorer le ciel avec la tête. Touche **Recentrer** pour retrouver la photo.
