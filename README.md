# Aremco Barriers — Website Mock (PoC)

Modernised commercial B2B mock for **Aremco Barriers** (Network Cable & Pipe Supports Ltd), built from `AREMCO_REDESIGN_SPEC.md` and `src/data/products-data.json`.

## Stack

- Vite + React
- Tailwind CSS v4
- Client-side routing (`home` / `products` views)
- Quote list persisted in `localStorage`

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (e.g. `http://127.0.0.1:5173`).

## Production build

```bash
npm run build
npm run preview
```

Static assets (including the hero installation photo) live under `public/images/`.

## Scope

- Home: hero, trust strip, 8 product highlights, sectors, process, case studies, about / meet the team, contact quote form
- Products: full 31-SKU catalogue with filters, search, and spec modal
- Quote drawer with transfer into the contact form

Synthetic mock only — not connected to live order or CRM systems.