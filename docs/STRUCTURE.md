# Repository Structure Guide

## Runtime vs Non-Runtime Boundaries

- `src/`, `public/`, and root config files are required to run the app.
- `docs/references/` stores design and visual references.
- `docs/archive/` stores generated screenshots and historical artifacts.
- `scripts/` may write outputs to `docs/archive/screenshots/*`.

## Source Conventions

- `src/app`: route entrypoints only.
- `src/features`: feature-level logic/components used by one domain area.
- `src/shared`: reusable UI/layout primitives.
- `src/core`:
  - `domain`: shared types and domain models
  - `api`: request/response contracts and mock client
  - `mock`: static data snapshots

## Asset Conventions

- Keep active runtime assets under `public/`.
- Keep icon assets in `public/icons/`.
- Keep logos in `public/logo/`.
- Keep exam sprites/images in `public/exam/`.

## Maintenance Rules

- Do not add generated screenshots to source folders; keep them in `docs/archive/screenshots/`.
- Keep top-level clutter low; new documentation belongs under `docs/`.
- Keep import boundaries clear (`app` -> `features/shared/core`, not reverse route coupling).
