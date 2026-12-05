import path from 'node:path'
import { defineConfig } from 'prisma/config'

// Prisma 7 loads this config before .env is applied, so fall back to a build-time
// placeholder. The real URL is always injected at runtime by docker-compose.
const databaseUrl =
  process.env.DATABASE_URL ??
  'postgresql://build:build@localhost:5432/build?schema=public'

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrations: {
    path: path.join('prisma', 'migrations'),
  },
  datasource: {
    url: databaseUrl,
  },
})