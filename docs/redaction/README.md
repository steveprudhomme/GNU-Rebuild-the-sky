# Rédiger pour les personnes qui explorent le ciel

[English](README.en.md)

## Écrire pour le début du secondaire

Visez le niveau AA des WCAG 2.2 pour l’accessibilité. Appliquez aussi le critère 3.1.5 (niveau AAA) au niveau de lecture. Cette règle couvre les guides, les notes de version, les formulaires de contribution et l’aide dans l’atlas.

Commencez par ce que la personne veut faire. Donnez une action par étape. Indiquez le résultat à vérifier. Avant un passage technique, expliquez l’idée avec des mots courants. Conservez le texte original des licences et des références. Expliquez leur rôle dans les guides du projet.

Pour les pages Web, indiquez la langue et classez les titres dans l’ordre. Décrivez les images utiles. Donnez aux liens des noms compréhensibles sans le texte voisin. Vérifiez le clavier, le contraste et la lecture sur un écran étroit. Demandez à un lecteur débutant de suivre une activité et de décrire son résultat avec ses mots.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Niveau de lecture](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html)

Appliquez ces règles à l’interface, aux guides, aux messages d’erreur et aux notes de version.

1. Commencez par la tâche du lecteur. Donnez le résultat attendu. Dans une procédure, numérotez les étapes et donnez une action par étape.
2. Employez des verbes concrets et la voix active. Placez la condition avant l’action. Gardez le même terme pour la même commande. Visez 20 mots par instruction et 25 par phrase explicative.
3. Définissez le terme technique au premier emploi. Par exemple, le système de coordonnées célestes (WCS) relie les pixels aux positions dans le ciel.
4. Si un passage exige une lecture avancée, proposez une explication simple ou un schéma accompagné de texte. Utilisez des titres descriptifs, des liens explicites et des libellés accessibles.
5. Mettez à jour les deux langues dans la même modification. Reprenez les libellés exacts de l’interface. Vérifiez les deux parcours avec le même exemple, les mêmes unités et les mêmes limites.

## Repères pour la rédaction

| Source du kit | Comment l’utiliser |
| --- | --- |
| WCAG 2.2 et explication du critère 3.1.5 (niveau AAA) | Faciliter la lecture des passages complexes et fournir une aide à la compréhension. |
| CAN-ASC-3.1:2025, langage clair | Aider le lecteur à trouver, comprendre et utiliser l’information. |
| Programmes, progressions et cadres d’évaluation du Québec | Adapter le vocabulaire et les explications au lectorat visé. Distinguer les éditions selon leur année d’application. |
| Simple French | Vérifier la longueur des phrases, les verbes et la constance du vocabulaire technique. |

Les 14 fichiers sources de cette édition ont été récupérés dans une copie locale du kit déjà téléchargée. Le fichier [SHA256SUMS](SHA256SUMS) contient leurs empreintes. L’[inventaire](inventaire.csv) fournit les adresses des éditeurs. Les publications restent dans leur langue d’origine. Leur distribution relève des conditions de chaque éditeur. Les copies locales sont exclues de Git.

Après un clonage, exécutez `powershell -File docs/redaction/Telecharger_ressources.ps1` depuis la racine. En cas d’échec, utilisez le raccourci du document. Le [guide du kit](LISEZ-MOI.md) décrit les formats et les sources hors périmètre.

## Réviser une traduction

1. Suivez la procédure depuis une nouvelle copie. Comparez les commandes, les chemins, les unités et les résultats attendus dans les deux guides.
2. Pour chaque illustration, décrivez l’information nécessaire pour réaliser l’étape. Donnez à chaque lien un nom explicite.
3. Depuis la racine du projet, lancez `python scripts/check.py`. La commande vérifie hors ligne les liens locaux, les traductions associées, les versions et l’inventaire.
4. Dans la demande de fusion, indiquez les étapes qui exigent un casque et précisez celles que vous avez testées.

## Employer des termes stables dans toute la documentation

Appliquez ces règles au manuel, aux deux README, aux guides techniques, aux notes de version et aux règles du projet. Appliquez-les aussi aux formulaires GitHub et à l’aide dans l’application. Pour l’anglais, utilisez l’ASD-STE100, édition 9, comme référence de rédaction. Pour le français, utilisez le kit de français technique.

Choisissez un verbe pour chaque action. Utilisez **ouvrir** pour un menu et **choisir** pour une option de ce menu. Commencez une instruction par un verbe. Si une condition détermine l’action, indiquez cette condition en premier. Visez 20 mots au maximum par phrase de procédure et 25 par phrase explicative. Reprenez les commandes et les libellés tels qu’ils apparaissent à l’écran.

| Terme du projet | Sens |
| --- | --- |
| Cible | Étoile ou autre objet que l’on veut observer. |
| Photo | Image prise par le télescope. |
| Fond de référence | Carte du ciel derrière les photos. |
| Champ de vision | Partie du ciel visible à l’écran. |
| Opacité | Mesure dans laquelle une photo cache le fond. |
| WCS | Nombres qui relient un point d’une photo à une position dans le ciel. |

Exemple de consigne : « Dans **Catalogue**, choisis **Mes observations**. » Vérifiez les termes techniques avec le vocabulaire du projet. La longueur des phrases ne suffit pas à vérifier le dictionnaire STE ou tous les critères WCAG.

[ASD-STE100, Issue 9](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf)

## Organiser le manuel avec Diátaxis

Prévoir quatre portes d’entrée selon le besoin du lecteur. Le tutoriel guide une première réussite. Un guide pratique mène à un résultat précis. La référence présente les commandes et les catalogues. Une explication montre comment fonctionne l’atlas. Ajouter un accès direct au dépannage par symptôme. Vérifier que chaque entrée existe dans les deux langues avant la publication. Le projet utilise Diátaxis comme méthode pratique. La vérification intégrale selon ISO/IEC/IEEE 26514:2022 reste ouverte.

[Guide Diátaxis](https://diataxis.fr/start-here/)

## Structurer les rubriques du manuel avec OASIS DITA 1.3

Pour chaque ajout ou révision du manuel, appliquez le modèle de contenu DITA 1.3 en français et en anglais. Diátaxis organise les parcours de lecture. DITA guide la structure de chaque rubrique.

| Type de rubrique DITA | Consigne du projet | Exemple dans l’atlas |
| --- | --- | --- |
| Procédure (task) | Donnez le but, les prérequis utiles, les étapes dans l’ordre et le résultat à vérifier. | Afficher sa première photo du Seestar |
| Concept (concept) | Expliquez une idée et son lien avec l’observation. | Comment le WCS place une photo |
| Référence (reference) | Organisez les données pour permettre une consultation rapide. | Préfixes des catalogues et objets répertoriés |
| Dépannage (troubleshooting) | Décrivez le symptôme, la cause possible, la solution et le moyen de vérifier le résultat. | Ma photo manque dans Cardboard |
| Entrée de glossaire (glossentry) | Donnez le terme et sa définition en mots courants. | Champ de vision |

Lors de la revue, vérifiez le type, le titre et la place de chaque rubrique dans les deux sommaires. Le manuel actuel est publié en HTML. Une déclaration de conformité XML exige une validation des sources DITA avec la grammaire 1.3 applicable.

[OASIS DITA 1.3 — Technical content](https://docs.oasis-open.org/dita/dita/v1.3/os/part2-tech-content/archSpec/technicalContent/dita-technicalContent-InformationTypes.html)

Les [sources du manuel français](../manual/fr/atlas.ditamap) sont organisées en rubriques DITA. Modifiez aussi la [carte anglaise](../manual/en/atlas.ditamap) et ses rubriques. Depuis la racine, exécutez `python scripts/build_handbook.py` pour publier les deux pages HTML. Avec DITA-OT, validez les fichiers XML en lançant `./scripts/validate_handbook.ps1 -DtdDirectory "CHEMIN/DITA-OT/plugins/org.oasis-open.dita.v1_3/dtd/technicalContent/dtd"` dans PowerShell. Remplacez le chemin par celui de votre installation.

## Maintenir le README du projet

L’agent documentation applique la présentation graduée aux deux README de la racine. En moins de 30 secondes, un visiteur doit pouvoir expliquer à quoi sert le projet, à qui il s’adresse et comment l’essayer. Gardez les procédures détaillées dans le manuel.

1. Ouvrez avec le nom du projet et une mission concrète en une ou deux phrases. Indiquez le périmètre et les exclusions utiles.
2. Annoncez la gratuité et le caractère libre dès l’en-tête. Nommez la licence exacte et reliez-la à son texte intégral.
3. Montrez le résultat près du début. Pour l’atlas, utilisez une capture dans la langue du lecteur, avec un texte de remplacement, et donnez accès à la démo. Pour un outil en ligne de commande, montrez une sortie représentative.
4. Listez les fonctions disponibles. Marquez chaque ajout futur « prévu » ou « en cours ». Précisez les prérequis matériels et logiciels, les versions minimales et l’espace disque lorsque cette valeur est connue.
5. Donnez un moyen simple d’obtenir et de lancer le logiciel. Incluez une commande minimale réutilisable, le dossier depuis lequel l’exécuter et le résultat attendu. Renvoyez à un guide d’installation pour les variantes.
6. Indiquez la version, le stade de développement, la cadence annoncée et les limites connues. Vérifiez ces informations dans le dépôt. Signalez l’absence de calendrier ou les essais encore à faire.
7. Reliez le site, les tickets, le guide de contribution, le code de conduite et le journal des modifications. Indiquez les autres canaux de communication lorsqu’ils existent.

À chaque révision, comparez les deux langues, les libellés de l’interface et la capture. Vérifiez les commandes, les liens, les chiffres de la démo et la distinction entre les fonctions livrées et les travaux de la feuille de route.
