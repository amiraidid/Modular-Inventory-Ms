# Inventory Management System

TypeScript-based REST API for managing products, warehouses, stock, reservations, and orders. Built with Express and Prisma (PostgreSQL), secure auth, robust error handling, and a clean service/repository architecture.

## Overview

- Auth with JWT and hashed passwords
- Customers, Products, Categories with strict uniqueness (e.g., `sku`)
- Warehouses with per-location inventory items
- Stock movements: `IN` · `OUT` · `ADJUSTMENT` · `RESERVATION` · `RELEASE`
- Reservations and orders with expiry/release flows
- Centralized errors, secure middleware, structured logging

## Tech Stack

- Node.js, Express 5, TypeScript
- Prisma ORM + PostgreSQL (see [prisma/schema.prisma](prisma/schema.prisma))
- Validation: Zod
- Security: Helmet, CORS, HPP, Rate Limiting
- Logging: Winston + daily rotate
- Docker + Docker Compose (dev profile)

## Quick Start

### A) Docker Compose (preferred)

Runs app + Postgres, generates Prisma client, applies dev migrations, then starts the dev server.

```bash
docker compose --profile dev up --build
```

- App: http://localhost:4040
- Health: `/health` · Readiness: `/ready`
- Compose waits for `db` healthcheck before starting the app

### B) Local Setup

1) Install dependencies

```bash
npm install
```

2) Create `.env` and set required variables (see Environment below)

3) Generate Prisma client & run migrations

```bash
npx prisma generate
npx prisma migrate dev
npm run prisma:seed # optional: seed initial data
```

4) Run in development

```bash
npm run dev
```

5) Build and run (production-style)

```bash
npm run build
npm start
```

## Environment

- PORT: server port (default: 4040)
- DATABASE_URL: PostgreSQL connection string (required)
- JWT_SECRET: signing secret for auth (required)
- CORS_ORIGIN: comma-separated allowlist of origins
- LOG_LEVEL: log verbosity (default: `info`)
- LOG_DIRECTORY: logs output directory (default: `./logs`)

Dockerized Postgres (`db` service) variables:

- POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB
- POSTGRES_PORT (default: 5432)

## Database & Prisma

- Provider: PostgreSQL; schema in [prisma/schema.prisma](prisma/schema.prisma)
- Generate client: `npx prisma generate`
- Dev migrations: `npx prisma migrate dev`
- Studio (optional): `npx prisma studio`
- Prisma client wiring in [src/shared/database](src/shared/database)

## Running (Dev & Prod)

- Dev (local): `npm run dev`
- Dev (docker): `docker compose --profile dev up --build`
- Prod style: `npm run build` then `npm start`

## API Overview

- Base path: `/api/v1`
- Health: `GET /health` · Readiness: `GET /ready`
- Modules:
  - Auth: `/api/v1/auth` (rate-limited, JWT-based)
  - Customers: `/api/v1/customers`
  - Category: `/api/v1/category`
  - Products: `/api/v1/products`
  - Warehouses: `/api/v1/warehouses`
  - Inventory Items: `/api/v1/inventory-item`
  - Stock Movements: `/api/v1/stock-movements`
  - Stock Reservations: `/api/v1/stock-reservation`
  - Inventory Orders: `/api/v1/inventory-orders`
  - Suppliers: `/api/v1/suppliers`
  - Purchase Orders: `/api/v1/purchase-orders`
  - Shipments: `/api/v1/shipments`
  - Payments: `/api/v1/payments`
  - Notifications: `/api/v1/notifications`

Protected endpoints expect `Authorization: Bearer <token>`.

## Security & Middleware

- CORS allowlist via `CORS_ORIGIN`
- Helmet for security headers
- HPP to prevent parameter pollution
- Rate limiting: API `300/15m`, Auth `30/15m`
- Request logging with correlation IDs

Role-based access control:

- Roles: `ADMIN`, `MANAGER`, `CLERK` (see [src/shared/enums/user.enum.ts](src/shared/enums/user.enum.ts))
- Fine-grained permissions per domain (view/create/update/delete, etc.) via [src/shared/enums/permission.enum.ts](src/shared/enums/permission.enum.ts)
- Sensitive routes (e.g., notifications create/update/delete, purchase orders, payments) are protected using role/permission middleware

## Scripts

- `dev`: nodemon + ts-node on [src/server.ts](src/server.ts)
- `build`: compile TS to `dist`
- `start`: run `dist/server.js`
 - `prisma:seed`: run Prisma seed via [prisma/seed.ts](prisma/seed.ts)

## Troubleshooting

- DB: verify `DATABASE_URL` and Postgres availability
- Docker: ensure `db` is healthy; app waits on healthcheck
- CORS: set `CORS_ORIGIN` to include frontend origins
- Auth: ensure `JWT_SECRET` is defined

## Project Structure

- Entry: [src/server.ts](src/server.ts) (bootstraps app and DB)
- App + routes: [src/app.ts](src/app.ts)
- Schema: [prisma/schema.prisma](prisma/schema.prisma) • Migrations: [prisma/migrations](prisma/migrations)
- Domain modules: [src/modules](src/modules)
- Shared: [src/shared](src/shared) (database, logger, middleware)
