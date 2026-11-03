# Backend

Express + TypeScript API for users and transactions. Persistence is SQLite via Sequelize.

## Architecture

```
src/
  domain/                          # Shared entities (User, Transaction)
  modules/
    user/                          # Per–use-case slices under useCases/
      useCases/fetchUsers/
      useCases/getUserById/
      ports/UserRepo.ts            # Shared persistence port
      adapters/SqliteUserRepo.ts   # SQLite adapter
      http/createUserRoutes.ts     # Express wiring for both slices
    transaction/                   # Per–use-case slices under useCases/
      useCases/fetchTransactions/
      ports/TransactionRepo.ts
      adapters/SqliteTransactionRepo.ts
      http/createTransactionRoutes.ts
  infrastructure/
    persistence/sqlite/            # Sequelize + SQLite: bootstrap, models, associations
    http/createApp.ts              # Express app wiring (cors, routes, errors)
  shared/
    http/                          # Pagination helpers, error middleware
  main.ts                          # Composition root: bootstrap → modules → createApp → listen
scripts/db/seed/                   # Seed script (100 users, 1000 transactions)
```

### How layers collaborate

Each use-case folder is a vertical slice: Input/Output types, use case at the root, inbound controllers (`toInput`), and outbound presenters under `adapters/presenters`. Slices depend on a shared module port (`UserRepo` / `TransactionRepo`); SQLite adapters are injected in `createUserModule` / `createTransactionModule`. Express routes live in each module’s `http/` folder and call toInput → execute → present.

Outbound presentation lives in `adapters/presenters` today (concrete presenters, no separate presenter port). If more delivery protocols are needed later (CLI, messaging, etc.), introduce a presenter **port** and add protocol-specific adapters that implement it.

If modules need to talk to each other later (a use case that involves more than one module), add a simple **facade** per module as that module’s public contract for in-process callers. Other modules (and multi-module use cases) depend on the facade instead of reaching into another slice’s internals.

### Endpoints

- `GET /api/users?limit=50&offset=0&sortBy=name|registrationDate&sortOrder=asc|desc`
- `GET /api/users/:id` — single user, or `404` if missing
- `GET /api/transactions?userId=<id>&limit=50&offset=0` (`userId` required)

List endpoints return `{ data, total, limit, offset }`.

### Seed

`npm run seed` clears and recreates 100 users and 1000 transactions bound by `userId`.

## Run locally

1. Install **Node.js 20+**.
2. From the repo root: `cd backend`
3. Install dependencies: `npm install`
4. Seed the database: `npm run seed`  
   (creates `data/app.sqlite` under `backend/`)
5. Start the API: `npm run dev` (watch) or `npm start`
6. Confirm it is up: open `http://localhost:3001/health`  
   Optional: `http://localhost:3001/api/users?limit=5`

Default port is `3001`. Override with `PORT`. Database path defaults to `data/app.sqlite`; override with `DATABASE_PATH`.
