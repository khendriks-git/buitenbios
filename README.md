# Buitenbios Amsterdam 2026

A lightweight, fast guide to outdoor cinemas in Amsterdam, rebuilt with **React 18**, **Vite 6**, **TypeScript**, and **Leaflet**.

## Features

- **Multi-year edition archive**: Switch between `2026`, `2025`, and `Alle Edities`, plus per-event edition tabs inside each detail modal.
- **Interactive maps**: Global **Overzicht / Kaart** toggle showing all venues, plus a per-event location map (both lazy-loaded for fast initial page loads).
- **Direct IMDb ratings**: Star rating badges shown directly on film listings with verified IMDb scores in `src/data/imdbRatings.ts` (and editable per film in Admin).
- **Live weather forecast**: 5-day Open-Meteo evening (21:00) forecast per venue.
- **Filters & FAQ**: Search, date, district (`Stadsdeel`), price, edition year, and 10 FAQ answers.
- **Affiliate partner showcase**: Configurable streaming partner cards and per-film stream links (MUBI, Cineville, Picl, Cinetree, etc.).
- **Admin panel**: Edit events, editions, films, IMDb ratings, and affiliate links, plus JSON import/export and reset. *(Currently stores changes in browser `localStorage`; real backend + auth is the next milestone.)*

## Local Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # preview production build locally
```

## Project Structure

```text
├── index.html
├── vercel.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── types/index.ts
    ├── data/
    │   ├── eventsData.ts      # 14 events + affiliate partners
    │   └── imdbRatings.ts     # IMDb rating lookup keyed by tt-ID
    └── components/
        ├── Header.tsx
        ├── FilterBar.tsx
        ├── EventGrid.tsx
        ├── EventCard.tsx
        ├── EventModal.tsx
        ├── EventMap.tsx       # lazy-loaded per-event Leaflet map
        ├── AllEventsMap.tsx   # lazy-loaded global Leaflet map
        ├── WeatherWidget.tsx
        ├── FaqSection.tsx
        ├── AffiliateSection.tsx
        └── AdminPanel.tsx
```

## Deploying to Vercel

1. Push the `main` branch to GitHub (`khendriks-git/buitenbios`).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import `khendriks-git/buitenbios`.
3. Vercel detects Vite automatically via `vercel.json` (`npm run build` → `dist/`).
4. Click **Deploy**, then add your custom domain `buitenbios.nl` under **Settings → Domains**.

Every subsequent push to `main` deploys automatically.
