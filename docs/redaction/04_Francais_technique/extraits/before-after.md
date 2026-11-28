# Avant / après

Chaque « avant » ci-dessous reprend le texte d'exemple du projet anglais
[AminBlg/SimpleEnglish](https://github.com/AminBlg/SimpleEnglish), rendu en
français avec les mêmes défauts. Chaque « après » applique le skill.

Ces paires sont des illustrations. Les sorties de modèle françaises réelles, non
retouchées, sont dans [`../evals/results/raw/`](../evals/results/raw/) et dans
[`../evals/results/RESULTS.md`](../evals/results/RESULTS.md).

## 1. Introduction de README (descriptif)

**Avant - une phrase de 34 mots, une de 39, deux participes présents :**

> sqlpipe est un outil en ligne de commande permettant de synchroniser des tables PostgreSQL vers Amazon S3 au format Parquet. Il a été conçu pour les équipes qui ont besoin d'un moyen léger de sortir leurs données de Postgres vers un lac de données sans avoir à déployer une plateforme ETL complète. sqlpipe se connecte directement à votre base, lit les données par lots, les convertit en Parquet colonnaire, et écrit le résultat dans le compartiment S3 de votre choix. Il prend en charge aussi bien les instantanés complets que les synchronisations incrémentales basées sur une colonne de filigrane, ce qui vous permet de l'exécuter une fois pour un rattrapage ou de le planifier en continu. La configuration tient dans un seul fichier YAML, rendant facile le versionnage de vos définitions de synchronisation aux côtés du reste de votre code d'infrastructure.

**Après - 25 mots par phrase au maximum, un sujet par paragraphe :**

> sqlpipe est un outil en ligne de commande qui copie des tables PostgreSQL vers Amazon S3 au format Parquet. Il déplace les données vers un lac de données sans plateforme ETL complète.
>
> sqlpipe se connecte à votre base et lit chaque table par lots. Il convertit les lots en Parquet et les écrit dans votre compartiment S3. Il copie une table entière, ou seulement les lignes nouvelles après une colonne de filigrane.
>
> La configuration tient dans un seul fichier YAML. Vous pouvez garder ce fichier sous gestion de version avec votre code d'infrastructure.

## 2. Section de dépannage (procédural)

**Avant - phrases de 40 mots, conditionnel, participe présent, conditions après l'ordre :**

> **Délais de connexion.** Si sqlpipe se bloque ou échoue avec `dial tcp: i/o timeout`, il conviendrait de vérifier que l'hôte qui exécute sqlpipe peut atteindre le port Postgres (généralement 5432) - il s'agit souvent d'un groupe de sécurité ou d'une règle de pare-feu bloquant la connexion. Si vous vous connectez à une base managée (RDS, Cloud SQL, etc.), confirmez que l'instance autorise les connexions depuis l'IP de sqlpipe. Vous pouvez également essayer d'augmenter `source.connect_timeout_seconds` dans votre configuration, car un réseau lent peut déclencher le délai par défaut.

**Après - une instruction par phrase, condition d'abord, un seul verbe pour « vérifier » :**

> **Délais de connexion.** sqlpipe s'arrête avec `dial tcp: i/o timeout` quand il n'atteint pas le port Postgres (5432 par défaut).
>
> 1. S'assurer que l'hôte qui lance sqlpipe atteint le port Postgres. Un pare-feu ou un groupe de sécurité le bloque le plus souvent.
> 2. Si la base est managée (RDS, Cloud SQL), s'assurer que l'instance accepte les connexions depuis l'adresse IP de sqlpipe.
> 3. Si le réseau est lent, augmenter `source.connect_timeout_seconds` dans la configuration.

## 3. Message d'erreur

**Avant :**

> Oups ! Une erreur est survenue lors de la tentative de connexion à la base de données. Veuillez vous assurer que vos identifiants ont été correctement configurés et réessayer, ou contacter votre administrateur si le problème persiste.

**Après :**

> La connexion à la base échoue : le mot de passe de l'utilisateur `app` est incorrect.
> Définir `DB_PASSWORD` avec la bonne valeur, puis relancer la connexion.
> Si l'erreur continue, demander un accès à votre administrateur de base de données.

## 4. Rapport d'incident (descriptif, présent de l'indicatif)

**Avant :**

> Nous avons identifié un incident qui aurait pu affecter la capacité de certains utilisateurs à accéder au service. Nos équipes ont travaillé avec diligence à sa résolution et les services ont désormais été entièrement rétablis. Nous nous excusons sincèrement pour la gêne occasionnée.

**Après :**

> Entre 14 h 02 et 14 h 31 UTC, 12 % des requêtes vers l'API échouent avec un code HTTP 502. Un déploiement à 14 h 00 supprime l'étape de préchauffage du cache, et les nœuds de cache saturent. Nous annulons ce déploiement à 14 h 27. Toutes les requêtes aboutissent à partir de 14 h 31. Nous ajouterons un contrôle de préchauffage au processus de déploiement cette semaine.

## 5. Rupture de compatibilité dans des notes de version

**Avant :**

> Veuillez noter que nous avons apporté quelques changements au point de terminaison utilisateurs qui pourraient nécessiter des mises à jour de votre intégration. Le champ `name` a été déprécié au profit de champs `first_name` et `last_name` séparés, vous voudrez donc mettre à jour votre code en conséquence.

**Après :**

> **Rupture :** mettre à jour vos appels à `/v2/users`. Le champ `name` se divise en `first_name` et `last_name`. Le champ `name` renverra null après le 2026-09-01.
