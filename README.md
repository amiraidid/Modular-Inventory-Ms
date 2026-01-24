# Inventory Management System

A modular, TypeScript-based REST API for managing products, warehouses, stock, reservations, and orders. Built on Express and Prisma (PostgreSQL), with secure auth, robust error handling, and a clean service/repository architecture.

**Features**
- **Auth**: JWT login/registration with hashed passwords.
- **Customers**: CRUD and association to inventory orders.
- **Products & Categories**: Product CRUD with category relations and unique `sku`.
- **Warehouses & Inventory Items**: Per-warehouse stock tracking with uniqueness constraints.
- **Stock Movements**: `IN`/`OUT`/`ADJUSTMENT`/`RESERVATION`/`RELEASE` for auditability.
- **Reservations & Orders**: Reserve, expire, release stock tied to orders.
- **Errors**: Centralized error handling.
- **Middleware**: `helmet`, `cors`, rate limiting, strict JSON parsing.

**Tech Stack**
- **Runtime**: Node.js, Express 5, TypeScript
- **Data**: Prisma ORM + PostgreSQL (see [prisma/schema.prisma](prisma/schema.prisma))
- **Security**: `helmet`, `cors`, `dotenv`, `bcrypt`, `jsonwebtoken`
- **Validation**: `zod`
# Inventory Management System (Backend)

Node.js + Express + TypeScript backend for managing products, stock, orders, and related operations. Uses Prisma with PostgreSQL, robust logging, rate limiting, secure middleware, and a Docker-based dev environment.

## Tech Stack

- Node.js, Express, TypeScript
- Prisma ORM (PostgreSQL) with `@prisma/adapter-pg`
- Zod for validation
- Winston + Daily Rotate for structured logs
- Helmet, HPP, CORS, Rate Limiting
- Docker + Docker Compose (dev profile)

## Quick Start

1) Install dependencies

```bash
npm install
```

2) Configure environment variables (create a `.env`)

See the Environment section below for required keys.

3) Generate Prisma client and run migrations

```bash
npx prisma generate
npx prisma migrate dev
```

4) Run in development

```bash
npm run dev
```

5) Build + run (production-style)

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

For Docker Compose `db` service:

- POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB
- POSTGRES_PORT (default: 5432)

## Run with Docker

Dev profile includes app + Postgres and auto-migration:

```bash
docker compose --profile dev up --build
```

- App: http://localhost:4040
- Health: `/health`, Readiness: `/ready`
- Compose waits for `db` healthcheck before starting app

## API Overview

- Base path: `/api/v1`
- Health: `GET /health` • Readiness: `GET /ready`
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

Auth: protected endpoints expect `Authorization: Bearer <token>`.

## Database & Prisma

- Provider: PostgreSQL; schema in `prisma/schema.prisma`
- Generate client: `npx prisma generate`
- Dev migrations: `npx prisma migrate dev`
- Studio (optional): `npx prisma studio`
- Prisma client setup in `src/shared/database/prisma.ts`

## Security & Middleware

- CORS allowlist via `CORS_ORIGIN`
- Helmet for security headers
- HPP to prevent parameter pollution
- Rate limiting: API `300/15m`, Auth `30/15m`
- Request logging with correlation IDs

## Logging

- Console + rotating file logs in `./logs`
- Configure with `LOG_LEVEL` and `LOG_DIRECTORY`
- Structured output with request context

## Scripts

- `dev`: nodemon + ts-node on `src/server.ts`
- `build`: compile TS to `dist`
- `start`: run `dist/server.js`

## Troubleshooting

- DB connection: verify `DATABASE_URL` and Postgres availability
- Docker: ensure `db` service is healthy; app waits on healthcheck
- CORS: set `CORS_ORIGIN` to include frontend origins
- Auth: ensure `JWT_SECRET` is defined

## Project Structure

- Entry: `src/server.ts` (bootstraps app and DB)
- App + routes: `src/app.ts`
- Schema: `prisma/schema.prisma` • Migrations: `prisma/migrations/*`
- Domain modules: `src/modules/*`
- Shared utilities: `src/shared/*` (database, logger, middleware)
