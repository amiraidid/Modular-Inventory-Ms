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

**Prerequisites**
- Node.js 18+ (recommended 20+)
- PostgreSQL 14+ (or use Docker via [docker-compose.yml](docker-compose.yml))
- npm (comes with Node.js)

**Environment Setup**
Create a `.env` at the repo root. Minimal local config:

```env
# Server
PORT=4040
NODE_ENV=development

# Database (adjust credentials/host/db as needed)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/inventory

# Auth
JWT_SECRET=replace-with-a-strong-secret
JWT_EXPIRES_IN=1d
BCRYPT_SALT_ROUNDS=10

# CORS (comma-separated allowed origins)
CORS_ORIGIN=http://localhost:3000

# Optional (used by docker-compose Postgres service)
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres ==> use your own password
POSTGRES_DB=inventory
POSTGRES_PORT=5432
```

**Getting Started (Local)**
1) Install dependencies

```bash
npm install
```

2) Generate Prisma Client and apply migrations

```bash
npx prisma generate
npx prisma migrate dev
```

3) Run the API (development)

```bash
npm run dev
```

The server listens on `http://localhost:4040`. See startup logs for DB connectivity.

4) Build and run (compiled)

```bash
npm run build
npm start
```

**Docker (Dev) — App + Postgres**
Use the provided [docker-compose.yml](docker-compose.yml) and [dockerfile](dockerfile) for a quick dev stack.

```bash
# Build and start with the dev profile
docker compose --profile dev up --build

# Stop and remove containers
docker compose --profile dev down
```

- The app service runs `npx prisma generate && npx prisma migrate dev && npm run dev` and exposes `4040`.
- The Postgres service uses `POSTGRES_*` values from `.env` and exposes `5432`.
- Health checks: app hits `/health`, Postgres uses `pg_isready`.

**Scripts** (see [package.json](package.json))
- `dev`: Start with `nodemon` + `ts-node` (see [src/server.ts](src/server.ts)).
- `build`: TypeScript compile to `dist/`.
- `start`: Run compiled server from `dist/server.js`.

**Base API Routes** (see [src/app.ts](src/app.ts))
- Auth: `/api/v1/auth`
- Customers: `/api/v1/customers`
- Categories: `/api/v1/category`
- Products: `/api/v1/products`
- Warehouses: `/api/v1/warehouses`
- Inventory Items: `/api/v1/inventory-item`
- Stock Movements: `/api/v1/stock-movements`
- Inventory Orders: `/api/v1/inventory-orders`
- Stock Reservations: `/api/v1/stock-reservation`

Refer to controllers/services under `src/modules/*` for endpoint specifics.

**Operational Notes**
- **Health/Readiness**: `GET /health` (liveness) and `GET /ready` (DB check).
- **Graceful Shutdown**: On `SIGINT`/`SIGTERM`, the server closes and disconnects Prisma (see [src/server.ts](src/server.ts)).
- **Rate Limiting**: Stricter on `/api/v1/auth`; general limiter on `/api`.
- **CORS**: Allowlist via `CORS_ORIGIN` (comma-separated).
- **Prisma**: PostgreSQL provider with `DATABASE_URL` (see [prisma/schema.prisma](prisma/schema.prisma)).

**Troubleshooting**
- Prisma Client missing: run `npx prisma generate`.
- Migrations fail: verify Postgres is reachable and `DATABASE_URL` is correct.
- CORS blocked: ensure `CORS_ORIGIN` contains your frontend URLs.
- Port conflicts: adjust `PORT` in `.env` and compose mapping.

**Notes**
- Swagger/OpenAPI is not included by default. If needed, add a doc generator and UI and wire it into the app.

---

© Inventory Management System — internal use; add a license if needed.
