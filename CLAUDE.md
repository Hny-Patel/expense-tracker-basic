# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Architecture

This is a single-page React app (Vite + React 19). All application logic lives in `src/App.jsx` — there is intentionally no component breakdown or routing. State is managed with `useState` hooks directly in `App`.

### Transaction model

```js
{
  id: number,           // Date.now() for new entries, hardcoded integers for seed data
  description: string,
  amount: string,       // BUG: stored as string, causes incorrect totals (string concat instead of addition)
  type: "income" | "expense",
  category: "food" | "housing" | "utilities" | "transport" | "entertainment" | "salary" | "other",
  date: string,         // "YYYY-MM-DD"
}
```

### State in `App`

| State variable     | Type    | Purpose                                      |
|--------------------|---------|----------------------------------------------|
| `transactions`     | array   | Master list of all transaction objects       |
| `description`      | string  | Controlled input for new transaction form    |
| `amount`           | string  | Controlled input for new transaction form    |
| `type`             | string  | Selected type for new transaction (`"expense"` default) |
| `category`         | string  | Selected category for new transaction (`"food"` default) |
| `filterType`       | string  | Active type filter on the table (`"all"` default) |
| `filterCategory`   | string  | Active category filter on the table (`"all"` default) |

### Derived values (computed inline, not stored in state)

- `totalIncome` — sum of all `income` transactions
- `totalExpenses` — sum of all `expense` transactions
- `balance` — `totalIncome - totalExpenses`
- `filteredTransactions` — `transactions` filtered by `filterType` and `filterCategory`

Categories are hardcoded: `["food", "housing", "utilities", "transport", "entertainment", "salary", "other"]`.
