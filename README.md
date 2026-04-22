# UAE CapEx / OpEx Dashboard

Single-page interactive dashboard visualizing 1,000 records of capital and
operating expenditure across five UAE conglomerates (Aldar, DAMAC, Dubai
Holding, Emaar, Majid Al Futtaim) for fiscal years 2023 – 2026.

The app reads `data/uae_capex_opex_dashboard.csv` at startup and renders
KPI cards, CapEx/OpEx and status pies, a grouped bar chart of spend by
company, and a sortable/filterable/paginated records table with a mobile
card view.

## Stack

- **React 19** + **TypeScript**
- **Vite** bundler
- **Tailwind CSS v4** (CSS-first `@theme` configuration)
- **shadcn/ui** components (hand-authored)
- **Recharts** for pies and bars
- **@tanstack/react-table** for the records table
- **Papa Parse** for CSV loading
- **lucide-react** icons

## Features

- **Global filters** — Year, Company, Expense Type; affect all KPIs, charts, and the table
- **Quarter toggle** — scoped to the charts row, narrows to Q1–Q4 or All
- **KPIs** — Total Estimated, Total Actual, Variance (Δ), Active Initiatives
- **Charts** — CapEx vs OpEx pie, Status mix pie, Estimated-vs-Actual grouped bar per company
- **Table** — debounced search (via `useDeferredValue`), sortable columns, column-visibility menu, pagination (10 / 25 / 50 / 100 rows per page)
- **Responsive** — table auto-collapses to a card list on mobile; charts and KPIs reflow at `md` and `xl` breakpoints
- **Dark mode** — toggle in the header, persisted to `localStorage`

## Getting started

```bash
pnpm install
pnpm dev       # dev server at http://localhost:5173
pnpm build     # production bundle in dist/
pnpm preview   # serve the built bundle
pnpm lint      # ESLint
```

## Project layout

```
.
├── data/
│   └── uae_capex_opex_dashboard.csv        # 1,000 rows, 17 columns
├── src/
│   ├── main.tsx
│   ├── App.tsx                             # page composition
│   ├── types.ts
│   ├── index.css                           # Tailwind + theme tokens
│   ├── lib/
│   │   ├── aggregate.ts                    # pure reducers for KPIs/charts
│   │   ├── constants.ts                    # colors, variant maps, tooltip style
│   │   ├── csv.ts                          # Papa Parse loader
│   │   ├── format.ts                       # AED / number / % formatters
│   │   └── utils.ts                        # cn() helper
│   ├── hooks/
│   │   ├── useDashboardData.ts             # loads + caches the CSV
│   │   └── useIsMobile.ts
│   └── components/
│       ├── ui/                             # shadcn primitives
│       └── dashboard/
│           ├── Header.tsx
│           ├── GlobalFilters.tsx
│           ├── KpiCards.tsx
│           ├── ChartsRow.tsx
│           ├── ExpenseTypePie.tsx
│           ├── StatusPie.tsx
│           ├── SpendByCompanyBar.tsx
│           ├── RecordsTable.tsx
│           ├── MobileRecordList.tsx
│           └── columns.tsx                 # TanStack column defs
├── index.html
├── vite.config.ts
└── package.json
```

## Dataset

`data/uae_capex_opex_dashboard.csv` — 17 columns:

Record_ID · Company_Name · Business_Unit · Department · Cost_Center · Region · Expense_Type · Initiative · Estimated_Budget_AED · Actual_Budget_AED · Delta_AED · Year · Quarter · Priority · Status · Approval_Status · Owner

Totals: ~AED 1.05 B estimated, ~AED 1.10 B actual, net variance +AED 57 M.
