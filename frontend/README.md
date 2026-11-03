# Frontend

React + TypeScript UI for browsing users and their transactions. Minimal Tailwind CSS. Pages talk to the API through application repositories (not Axios directly).

## Architecture

```
src/
  domain/
    User.ts
    Transaction.ts
  application/
    ports/RepoPort.ts
    repositories/UserRepo.ts
    repositories/TransactionRepo.ts
  hooks/
    useFetchResource.ts
    useUserLookup/
  components/
    Table/                 # generic columns + rows table
    Pagination/
    LoadingSpinner.tsx
  pages/
    UsersPage/             # /users (+ types/FetchUsersQuery, utils/)
    TransactionsPage/      # /users/:userId/transactions (+ types/, utils/)
  shared/
    http/                  # axios client, error message helper
    format/                # dates, prices, sort constants + UserSortBy/SortOrder
    a11y/                  # shared focus styles
  App.tsx                  # composition root: repos + routes
```

## How the abstractions work

### Data access (`application/`)

- **`RepoPort`** — simple interface: `fetch(query) → PagedResult`. UI hooks depend on this, not on URLs or Axios.
- **`UserRepo` / `TransactionRepo`** — concrete adapters. Implement `fetch` (and `UserRepo.getById` for existence checks). Wired once in `App.tsx` and passed into pages.

### Hooks

- **`useFetchResource(repo, getInitialQuery)`** — owns paginated query state, calls `repo.fetch`, exposes `{ isLoading, data, error, query, setQuery, setPage, refetch }`. Pages stay thin: change query → refetch.
- **`useUserLookup(userRepo, userId)`** — checks that a user exists before showing transactions. Returns `{ isLoading, isFound, isNotFound }` via `USER_LOOKUP_STATUS` constants. Missing users redirect home.

### `Table` (`components/Table/`)

Generic, domain-agnostic table driven by config:

- Caller passes **`columns`** (header + `render(row)`) and **`rows`**.
- **`TableRoot`** — shell: header + body.
- **`TableHeader` / `TableHeaderCell`** — one header per column; optional sort click + keyboard.
- **`TableBody` / `TableBodyRow`** — one row per item; cells = `column.render(row)`. Optional whole-row click.
- Feature tables (`UsersTable`, `TransactionsTable`) only supply column defs and data.

### Other UI pieces

- **`Pagination`** — turns `total` / `limit` / `offset` into page buttons; calls `onPageChange`.
- **`LoadingSpinner`** — shared loading indicator.
- **Page folders** (`Layout`, `Heading`, `Content`, `Error`, …) — presentational slices so page files mainly wire data and handlers.

### Shared helpers

- **`shared/http`** — single Axios client; `toErrorMessage` for fetch failures.
- **`shared/format`** — `formatDate`, `formatPrice`, `SORT_BY` / `SORT_ORDER`, `sortLabel`, `UserSortBy` / `SortOrder`.
- **Page `types/` + `utils/`** — `FetchUsersQuery` / `FetchTransactionsQuery`, ids, initial queries, row aria labels.
- **`hooks/useUserLookup/types`** — user lookup status constants.
- **`shared/a11y`** — keyboard focus style (2px black border, no default outline).

## Routes

| Path | Page |
|------|------|
| `/` | Redirects to `/users` |
| `/users` | Users list (sort + pagination) |
| `/users/:userId/transactions` | That user’s transactions (after user lookup) |
| `*` | Redirects to `/` |

Default page size is **50**. User name / registration date sorting is server-side.

## Run locally

1. Install **Node.js 20+**.
2. Start the **backend** first (see `backend/README.md`) so the API is on `http://localhost:3001`.
3. From the repo root: `cd frontend`
4. Install dependencies: `npm install`
5. Optional: copy `.env.example` to `.env` and set `VITE_API_BASE_URL` if the API is not on `http://localhost:3001`.
6. Start the UI: `npm run dev`
7. Open the URL Vite prints (usually `http://localhost:5173`) and go to `/users`.
