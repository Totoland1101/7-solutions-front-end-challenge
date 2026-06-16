# Department Summary API

A TypeScript + Express API that fetches user data from [dummyjson.com](https://dummyjson.com/users) and returns it grouped by department.

## Tech Stack

- Node.js (18+)
- TypeScript
- Express
- Jest + ts-jest + Supertest

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Server starts at [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

### Run tests

```bash
npm test
```

## API

### GET `/users/department-summary`

Fetches all users from the external API and returns a summary grouped by department.

**Response shape**

```json
{
  "Engineering": {
    "male": 3,
    "female": 2,
    "ageRange": "24-45",
    "hair": {
      "Black": 2,
      "Blond": 1,
      "Brown": 2
    },
    "addressUser": {
      "JohnDoe": "12345",
      "JaneSmith": "67890"
    }
  }
}
```

| Field | Description |
|---|---|
| `male` / `female` | Count of users by gender in this department |
| `ageRange` | `"min-max"` age string across all users in the department |
| `hair` | Map of hair color → count |
| `addressUser` | Map of `firstNameLastName` → postal code |

## Project Structure

```
src/
├── index.ts               # Server entry point (listen)
├── app.ts                 # Express app and route definitions
├── types.ts               # User, DepartmentStats, DepartmentSummary
└── services/
    └── userService.ts     # fetchAllUsers + groupByDepartment (pure)

tests/
├── userService.test.ts    # Unit tests for groupByDepartment
└── api.test.ts            # Integration tests for the HTTP endpoint
```

## Key Design Decisions

**`groupByDepartment` is a pure function** — it takes a `User[]` and returns `DepartmentSummary` with no side effects. This makes it trivial to unit test in isolation without mocking the network.

**`app.ts` vs `index.ts` separation** — the Express app is exported from `app.ts` so tests can import it directly. `index.ts` only calls `app.listen`, which means tests never bind to a port.

**Single-pass `reduce`** — all department stats (gender counts, ages, hair, addresses) are accumulated in one pass over the user array for O(n) performance regardless of the number of departments.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the server listens on |
