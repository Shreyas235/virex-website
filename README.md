# VIREX website

Corporate wires & cables website for VIREX (Phase 1).

- `web/` — Next.js (TypeScript, Tailwind). Dev: `cd web && npm install && npm run dev` → http://localhost:5173
- `cms/` — Strapi CMS (MySQL). Dev: `cd cms && npm install && npm run develop` → http://localhost:1337/admin

## Setup
1. Create a MySQL database `virex_website` and a user (see `cms/.env.example`).
2. Copy `cms/.env.example` to `cms/.env` and fill in the database details.
3. Copy `web/.env.example` to `web/.env.local`.

Brand colours live in `web/src/app/globals.css` (`@theme`). Never commit `.env` files.
