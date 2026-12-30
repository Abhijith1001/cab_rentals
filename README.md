# Self-drive car and bike rental (frontend)

Next.js App Router, TypeScript and Tailwind. **Frontend only:** listings, prices, availability and accounts come from typed sample data; sign-in, vehicle holds, payments and uploads are simulated in the browser.

Business name, cities, phone and email are placeholders in `src/config/business.ts`.

Photos are licensed from Pexels and Wikimedia Commons and load straight from their CDNs (`src/data/photos.ts`, `src/lib/image-loader.ts`). Every photo is credited on `/image-credits`.

## Plan

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Sitemap, data model, booking states | Approved |
| 1 | Design system and public pages | In review |
| 2 | Search and booking flow | Not started |
| 3 | Accounts and payments (demo) | Not started |
| 4 | Admin (demo) | Not started |
| 5 | Tests and deployment | Not started |

## Docs

- [01 · Sitemap](docs/01-sitemap.md)
- [02 · Data model](docs/02-data-model.md)
- [03 · Booking states](docs/03-booking-states.md)

## Scripts

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Deployment

Netlify, configured in `netlify.toml`. Set `NEXT_PUBLIC_SITE_URL` to the live address if it changes.
