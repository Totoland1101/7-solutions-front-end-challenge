# Auto Delete Todo List

A React + TypeScript app that displays a list of items (Fruits & Vegetables) with auto-return behavior when moved to their category columns.

## Features

- Click any item in the **List** to move it into its category column (Fruit or Vegetable)
- Each item in the column has a **5-second countdown** shown as a shrinking progress bar
- After 5 seconds the item **automatically returns** to the bottom of the List
- Click an item while it is in a column to **immediately return** it to the bottom of the List

## Tech Stack

- React 18
- TypeScript
- Vite

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

```
src/
├── main.tsx               # App entry point
├── App.tsx                # Root component — state and timer logic
├── App.css                # Layout and button styles
├── index.css              # Global reset
├── types.ts               # Item, ColumnItem, ItemType
├── data.ts                # Initial list of 11 items
└── components/
    └── ColumnItem.tsx     # Column button with countdown progress bar
```

## How It Works

State is managed in `App.tsx` using three pieces:

| State | Description |
|---|---|
| `mainList` | Items currently in the left list |
| `columns` | Items currently in the Fruit or Vegetable column |
| `timers` (ref) | Map of item name → timeout ID for auto-return |

When an item is clicked from the list, it is removed from `mainList`, added to the matching column with a `addedAt` timestamp, and a 5-second `setTimeout` is registered. When the timer fires (or the user clicks the item early), the timeout is cleared and the item is appended to the bottom of `mainList`.

The `ColumnItem` component reads `addedAt` and runs a 50 ms interval to update a progress bar width, giving a visual countdown without affecting the parent timer logic.
