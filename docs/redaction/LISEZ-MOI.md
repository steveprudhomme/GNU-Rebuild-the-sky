# Ressources gratuites — français technique contrôlé et accessibilité

[English](LISEZ-MOI.en.md)

Ce kit aide à trouver des guides de rédaction. Chaque raccourci ouvre la page d’un éditeur. L’inventaire donne la liste des fichiers. Gardez les documents téléchargés ensemble pour les lire hors ligne.

**Édition : 17 novembre 2026**

## Contenu du ZIP

Ce ZIP est un **kit de téléchargement**, et non une copie des publications : l’environnement de création n’a pas pu télécharger les fichiers depuis Internet. Il comprend un script Windows PowerShell, un inventaire CSV/JSON et des raccourcis `.url` vers chaque source. Aucun des PDF, DOCX, HTML ni le dépôt GitHub complet n'est déjà inclus.

## Utilisation sous Windows 11

1. Extraire le ZIP dans un dossier local.
2. Ouvrir PowerShell dans le dossier `ressources_redaction_francais_gratuites`.
3. Lancer : `powershell -ExecutionPolicy Bypass -File .\Telecharger_ressources.ps1`
4. Vérifier les documents téléchargés dans les dossiers thématiques. Si un téléchargement échoue, ouvrir le raccourci `.url` correspondant.

Le script télécharge les documents depuis leurs sites d'origine et refuse les fichiers PDF invalides. Pour les pages HTML, les ressources annexes (images, CSS) ne sont pas nécessairement enregistrées. Le bouton « Imprimer » du navigateur permet souvent de conserver un PDF lisible.

## Organisation

- `01_WCAG` : traduction française 2026 des WCAG 2.2 et explications du critère 3.1.5.
- `02_Canada` : norme CAN-ASC-3.1:2025 en HTML et Word.
- `03_Quebec` : programmes, progressions et cadres d’évaluation en français langue d’enseignement (primaire et secondaire), incluant les nouveaux programmes applicables en 2027-2028.
- `04_Francais_technique` : dépôt GitHub indépendant `quantumsheep/simple-french`, non officiel.

## Ressources non intégrées

- **Guide du français rationalisé GIFAS** : copie officielle gratuite non confirmée. Contacter https://gifas.fr/ .
- **ISO 24495-1:2023** : texte complet payant, donc non intégré. Page officielle : https://www.iso.org/fr/standard/78907.html .

## Conditions

Les documents restent la propriété de leurs auteurs et éditeurs respectifs. Leur accès gratuit ne signifie pas nécessairement qu'ils peuvent être redistribués ou modifiés librement. Le projet GitHub est fourni sous les termes de sa licence actuelle, à vérifier avant usage.
