# Contribuer

[English](CONTRIBUTING.en.md)

Vous pouvez aider en signalant une étape difficile du manuel. Un ticket décrit un problème ou une idée. Un commit enregistre des changements. Une demande de fusion invite l’équipe à les vérifier.

Pour commencer, reproduisez un bogue, précisez une instruction d’installation ou ajoutez un test avec un FITS synthétique. Les tickets portant l’étiquette `good first issue` sont destinés aux premières contributions. Discutez d’abord dans un ticket des changements de format d’index, de projection ou d’interface publique.

## Faire une première contribution

1. Choisissez un [ticket pour débuter](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) ou signalez un problème reproductible.
2. Créez une copie du dépôt sur GitHub (fork), puis clonez-la sur votre ordinateur.
3. Depuis main, créez votre branche avec `git switch -c clarifier-importation`.
4. Exécutez les vérifications ci-dessous. Proposez votre modification sur main et joignez le lien vers le ticket.

Consacrez un commit à chaque changement indépendant. Si le changement touche les utilisateurs, liez le ticket ou la demande de fusion dans les deux journaux.

## Développement

Installez Python 3.11 ou plus récent, Node.js 20 ou plus récent et les dépendances de développement. Depuis la racine, exécutez les commandes suivantes.

```sh
python -m pip install -r requirements-dev.txt
python scripts/check.py
```

La commande vérifie le Python, la syntaxe JavaScript, les tests et la cohérence de la version. Pour les changements visuels, indiquez la cible, le champ angulaire et le navigateur testés. Pour WebXR, distinguez les essais sur écran et sur casque.

## Proposer une modification

Enregistrez chaque changement dans un commit distinct. Chaque contributeur signe ses propres commits avec `git commit -s` après avoir lu le [Developer Certificate of Origin 1.1](https://developercertificate.org/). La mention Signed-off-by atteste votre droit de soumettre la contribution. Décrivez le résultat, les tests et les limites dans la pull request. Avant la fusion, le responsable vérifie le changement. Les tests automatiques doivent réussir.

## Versions

Le fichier VERSION fait autorité pour `python atlas.py --version`. Pour chaque publication, mettre à jour VERSION et les deux journaux ensemble, exécuter les vérifications et créer une étiquette annotée `vX.Y.Z` sur le commit testé. Utiliser `git push origin main` puis `git push origin vX.Y.Z`. Les lanceurs, les options CLI et la structure documentée de l’index constituent les interfaces suivies. Après 1.0.0, une rupture exige une version majeure, une fonctionnalité compatible une mineure et une correction compatible un correctif. Durant 0.y.z, indiquer toute rupture explicitement dans le journal et augmenter la mineure.

[SemVer 2.0.0](https://semver.org/lang/fr/) · [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/)

Mettez à jour les deux langues dans la même modification. Suivez les [règles de rédaction](docs/redaction/README.md).

## Reconstruire le manuel

Modifiez la rubrique dans les deux langues, puis reconstruisez le PDF, le HTML5, les pages man et GNU Info depuis la racine du dépôt. Le guide de rédaction décrit les outils, les illustrations, les chemins de sortie et les contrôles. [Publication du manuel](docs/redaction/README.md#publier-le-manuel)

```sh
python scripts/build_handbook.py
```
