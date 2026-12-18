# clean-architecture-ts-example

A full-stack TypeScript monorepo demonstrating **Clean Architecture**, **Ports & Adapters (Hexagonal Architecture)**, **Vertical Slice Organization**, and **Clean Code** principles across an Express API and a React frontend.

The application models a simple **Users & Transactions** domain so the focus stays on clear boundaries, dependency inversion, and maintainable structure rather than framework boilerplate.

## Repository Structure

```
.
├── backend/    # Express + TypeScript API (SQLite via Sequelize)
└── frontend/   # React + TypeScript + Tailwind CSS UI (Vite)
```

## Architectural Highlights

### Backend (`backend/`)

See [`backend/README.md`](backend/README.md) for full details.

- **Framework-agnostic domain** (`src/domain/`): Plain entity types (`User`, `Transaction`) with zero Express, Sequelize, or HTTP dependencies.
- **Modular vertical slices** (`src/modules/{user,transaction}/useCases/`): Each use case owns its `Input`/`Output` types, use-case logic, inbound controller (`toInput`), and outbound presenter (`present`).
- **Ports & Adapters**: Use cases depend on repository ports (`UserRepo`, `TransactionRepo`), never on concrete persistence adapters (`SqliteUserRepo`, `SqliteTransactionRepo`) or Sequelize models.
- **Consistent request pipeline**: Every endpoint flows through `Controller.toInput -> UseCase.execute -> Presenter.present`.
- **Composition root** (`src/main.ts`): Bootstraps SQLite, wires modules and dependencies at the edge, creates the Express app, and starts listening.

### Frontend (`frontend/`)

See [`frontend/README.md`](frontend/README.md) for full details.

- **Ports & Repository adapters** (`src/application/`): Pages and hooks depend on `RepoPort` rather than calling Axios directly. Concrete adapters (`UserRepo`, `TransactionRepo`) encapsulate HTTP details.
- **Composition root** (`src/App.tsx`): Instantiates repositories once and injects them into route elements.
- **Reusable data hooks** (`src/hooks/`): `useFetchResource` manages pagination, query state, loading, and errors; `useUserLookup` handles user existence checks before rendering transactions.
- **Domain-agnostic UI primitives** (`src/components/`): Generic `Table`, `Pagination`, and `LoadingSpinner` components decoupled from domain models.
- **Thin pages** (`src/pages/`): Feature screens delegate layout, headings, tables, and error states to cohesive presentational slices.

## Quick Start

### Prerequisites

- **Node.js 20+**

### 1. Start the Backend

```bash
cd backend
npm install
npm run seed   # Creates and seeds data/app.sqlite (100 users, 1000 transactions)
npm run dev    # Starts API on http://localhost:3001
```

Verify with `http://localhost:3001/health`.

### 2. Start the Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev    # Starts UI on http://localhost:5173
```

Open `http://localhost:5173` (redirects to `/users`).

## License

[MIT](LICENSE)
