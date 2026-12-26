# Stay — Hotel CRM

A Next.js (App Router) + Tailwind v4 hotel CRM / PMS front end.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Structure

```
src/
├── app/
│   ├── layout.tsx              # fonts (DM Serif Display + Jost), globals
│   ├── globals.css             # Stay palette as Tailwind theme tokens
│   └── (dashboard)/            # route group sharing the sidebar layout
│       ├── layout.tsx
│       ├── page.tsx            # Dashboard  (/)
│       ├── reservations/       # page.tsx + reservations-table.tsx (client)
│       ├── rooms/              # page.tsx + rooms-grid.tsx (client)
│       ├── guests/             # page.tsx + guests-table.tsx (client)
│       ├── housekeeping/       # page.tsx + task-board.tsx (client)
│       ├── payments/
│       └── settings/
├── components/
│   ├── layout/                 # sidebar (desktop + mobile drawer), nav items
│   ├── ui/                     # Card, Button, Badge, StatCard, Table, …
│   └── charts/                 # dependency-free SVG bar + donut charts
└── lib/
    ├── types.ts                # domain types
    ├── data.ts                 # mock data — replace with API/DB calls
    └── utils.ts                # cn, currency/date formatting
```

Pages are server components that read from `lib/data.ts`; interactive bits
(filters, search, task board) live in a co-located client component.

## Theme

| Token    | Hex       | Use                          |
| -------- | --------- | ---------------------------- |
| espresso | `#3b2f26` | primary text, active, CTAs   |
| cocoa    | `#5c4a3d` | secondary text               |
| taupe    | `#a68b6d` | accent                       |
| sand     | `#cdb89f` | charts, hover                |
| linen    | `#ede4d8` | soft fills                   |
| cream    | `#f8f4ee` | subtle surfaces              |
