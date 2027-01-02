# Architecture VERILINK

- `src/` : frontend Next.js historique conservé à la racine.
- `apps/api` : API NestJS.
- `apps/ai-service` : service Python/FastAPI.
- `packages/database` : schéma Prisma et migrations PostgreSQL.
- `packages/shared` : types et contrats à partager.
- `infra/` : configuration d’infrastructure.
- `docs/` : documentation technique.

Le frontend ne doit pas contenir de clés OpenRouter ni accéder directement aux données administratives.
