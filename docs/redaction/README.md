# Rédiger pour les personnes qui explorent le ciel

[English](README.en.md)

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
