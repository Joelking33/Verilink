# Base de données

PostgreSQL est prévu avec Prisma. Le schéma initial couvre utilisateurs, rôles, sessions, analyses, signalements, notifications, historique, audit, usage invité et paramètres système.

Les fichiers vidéo/audio restent dans un stockage objet privé ; la base conserve leurs références et métadonnées.

Commandes prévues :

```bash
cd packages/database
npm run generate
npm run migrate:dev
```

La migration doit être validée sur une base PostgreSQL avant toute utilisation.
