# CAT Webapp

CAT preparation web application built with Next.js App Router and TypeScript.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev`: start local dev server
- `npm run build`: production build
- `npm run start`: run production server
- `npm run lint`: run ESLint
- `npm run check:console`: Playwright browser console/network check (`/`, `/dashboard`)
- `npm run check:dashboard:filters`: dashboard filter style assertions + screenshots
- `npm run capture:dashboard`: capture dashboard screenshot
- `npm run capture:exam`: capture exam screenshot

## Project Structure

```text
src/
  app/                # Next.js routes
  core/               # Domain models, API contracts/client, mock data
  features/           # Feature-scoped modules (dashboard, exam)
  shared/             # Reusable layout and UI primitives
public/               # Runtime static assets
scripts/              # Dev/testing automation scripts
docs/
  adr/                # Architecture decisions
  product/            # Product briefs
  references/         # Design/reference inputs
  archive/            # Historical screenshots/artifacts
```

See [`docs/STRUCTURE.md`](docs/STRUCTURE.md) for detailed conventions.
