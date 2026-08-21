# Kootabkoonyit — Frontend

Next.js (App Router) + TypeScript + Tailwind CSS frontend for **Kootabkoonyit**, a digital hub
preserving Kalenjin culture, language, heritage and history.

> Demo/MVP. Built to communicate the vision convincingly to stakeholders and community partners.

---

## Getting started

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                # http://localhost:3000
```

The backend should be running at `http://localhost:5000` (see `../backend/README.md`).

**It also runs standalone.** Every page falls back to a bundled snapshot of the seed data when the
API is unreachable, and shows a "Demo data" banner so nobody mistakes it for live content. That
snapshot lives in `src/data/fallback.json` and is generated from the backend seed by
`npm run export:fallback` in the backend — it is not hand-maintained.

---

## Environment

```ini
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Scripts

| Script              | Does                             |
| ------------------- | -------------------------------- |
| `npm run dev`       | Dev server on port 3000          |
| `npm run build`     | Production build                 |
| `npm start`         | Serve the production build       |
| `npm run typecheck` | Type-check without emitting      |
| `npm run lint`      | Next lint                        |

---

## Pages

| Route              | Rendering | What it does                                                          |
| ------------------ | --------- | --------------------------------------------------------------------- |
| `/`                | Static    | Hero, featured articles, cultural highlights, library, tiers, counters |
| `/blogs`           | Dynamic   | Listing with search, category chips, featured article, pagination      |
| `/blogs/[slug]`    | SSG       | Full article, author, date, read time, tags, related posts             |
| `/library`         | Dynamic   | Resource cards with type filter and demo download buttons              |
| `/membership`      | Static    | Four tiers, points table, M-Pesa payment UI, FAQ                       |
| `/contributors`    | Static    | Podium plus full ranked leaderboard                                    |
| `/about`           | Static    | Mission, vision, community goals, timeline                             |
| `/login`           | Client    | JWT sign-in, with the seeded demo account one click away               |
| `/register`        | Client    | Registration with a password-strength meter                            |

Article pages are pre-rendered at build time via `generateStaticParams`, and API reads revalidate
every 30 seconds.

---

## Design system

The palette lives in `tailwind.config.ts` — warm highland earth tones:

| Token    | Role                                        |
| -------- | ------------------------------------------- |
| `forest` | Deep canopy green — primary, headers, text  |
| `tea`    | Bright plantation green — accents           |
| `gold`   | Ceremonial brass — CTAs, eyebrows, emphasis |
| `bark`   | Brown earth — Bronze tier, History category |
| `cream`  | Page background                             |

Type pairs **Fraunces** (serif headings, via `next/font`) with **Inter** (body). The `kente-rule`
utility draws a woven band used as a section divider, echoing beadwork.

Imagery is placeholder photography loaded by URL — tea plantations, Rift Valley hills, dairy
cattle, homesteads, runners, ornaments and cultural gatherings.

Accessibility: visible focus rings throughout, labelled form fields, `aria-pressed` filter chips,
`aria-current` pagination, real `<table>` semantics on the leaderboard, and the animated counters
honour `prefers-reduced-motion`.

---

## State

Redux Toolkit handles authentication only — everything else is server-rendered, so a global store
would be overhead. `src/store/authSlice.ts` exposes `login`, `register`, `restoreSession` and
`logout`; the JWT is kept in `localStorage` and attached by an axios interceptor. `Providers`
rehydrates the session on mount, and `initialised` lets the navbar avoid a signed-out flicker.

---

## Project layout

```text
frontend/src/
├── app/
│   ├── layout.tsx           Fonts, metadata, navbar/footer shell, Redux provider
│   ├── page.tsx             Home
│   ├── blogs/               Listing + [slug] detail
│   ├── library/ membership/ contributors/ about/ login/ register/
│   ├── loading.tsx          Route skeleton
│   ├── not-found.tsx        404
│   └── globals.css          Tailwind layers and component utilities
├── components/
│   ├── ui/index.tsx         Button, Badge, Container, SectionHeading, PageHeader, notices
│   ├── layout/              Navbar (responsive drawer), Footer
│   ├── home/                Hero, CulturalHighlights, Statistics
│   ├── blogs/               BlogCard, FeaturedBlogCard, search/category/pagination
│   ├── library/             ResourceCard, TypeFilter
│   ├── membership/          TierCard, PaymentPanel
│   └── auth/AuthShell.tsx   Split-screen auth layout and Field input
├── lib/
│   ├── api.ts               Axios instance, token storage, error messages
│   ├── content.ts           Server data access with offline fallback
│   ├── types.ts             Shared types mirroring the API
│   ├── format.ts            Dates, numbers, tier/category styling, content parsing
│   └── membership.ts        Tier definitions and point activities
├── store/                   Redux Toolkit store, auth slice, Providers
└── data/fallback.json       Generated seed snapshot (do not edit by hand)
```

---

## Known demo limitations

- **The payment flow is UI only.** `PaymentPanel` validates a Kenyan mobile number and simulates
  the M-Pesa STK push with a timeout. No provider is integrated and no money moves.
- **Library downloads do nothing.** Buttons acknowledge the click and say so; `fileUrl` values are
  placeholders and no files ship with the repo.
- **Tier gating is presentational.** Locked badges are shown, but nothing is actually withheld.
- The JWT lives in `localStorage`, which is convenient for a demo and not the right choice for
  production.
- Article bodies are parsed with a small helper (`parseContent`) that handles `##` headings and
  paragraphs — not a full markdown renderer.
- Images are unoptimised `<img>` tags against remote URLs rather than `next/image`, which keeps the
  demo portable without configuring an image loader for every host.
