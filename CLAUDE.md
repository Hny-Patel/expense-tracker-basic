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

This is a single-page React app (Vite + React 19) with no routing. State is managed with `useState` hooks.

### Component tree

```
App
├── Summary          — displays totals (income, expenses, balance)
├── TransactionForm  — form to add a new transaction
└── TransactionList  — filterable table of transactions
```

**`App`** is the single source of truth. It holds the `transactions` array and passes it down to all three children. It exposes an `onAdd` callback to `TransactionForm` to append new transactions.

**`Summary`** (`src/Summary.jsx`) receives `transactions` and derives `totalIncome`, `totalExpenses`, and `balance` internally.

**`TransactionForm`** (`src/TransactionForm.jsx`) owns its own form state (`description`, `amount`, `type`, `category`). On submit it calls `onAdd(transaction)` and resets itself.

**`TransactionList`** (`src/TransactionList.jsx`) receives `transactions` and owns its own filter state (`filterType`, `filterCategory`). Filtering is derived inline.

### Transaction model

```js
{
  id: number,           // Date.now() for new entries, hardcoded integers for seed data
  description: string,
  amount: number,
  type: "income" | "expense",
  category: "food" | "housing" | "utilities" | "transport" | "entertainment" | "salary" | "other",
  date: string,         // "YYYY-MM-DD"
}
```

The `categories` array is defined locally in both `TransactionForm` and `TransactionList` — a candidate for extraction to a shared constants file if it grows.
