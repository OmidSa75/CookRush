# CookRush docs: the captain

These docs steer the project. Read them before building. Update them when a decision changes.

## Map

| File | Answers | Update when |
|---|---|---|
| [`../CONTEXT.md`](../CONTEXT.md) | What do the words mean? | A term is resolved or renamed |
| [`architecture.html`](architecture.html) | What are we building? | A component or connection is added, removed or changed |
| [`it-current-state.html`](it-current-state.html) | What exists right now? | A planned component gets built |
| [`user-stories/`](user-stories/README.md) | What must it do, and for whom? | Scope changes, or a story starts or finishes |
| `adr/` (create on first use) | Why did we choose this? | A decision is hard to reverse, surprising and a real trade-off |

## Working loop

1. Pick the top `Ready` story in [`user-stories/README.md`](user-stories/README.md).
2. Check its terms against `CONTEXT.md`. Fix the glossary first.
3. Build it. Move the component from planned to live in `it-current-state.html`.
4. If the build changed the shape of the system, update `architecture.html`.
5. Mark the story `Done`.

## Decisions so far

- Frontend: React + Vite + TypeScript SPA and installable PWA (phone-first). No SSR, everything is behind login. Tailwind + shadcn/ui, TanStack Query, React Router, React Hook Form + Zod, Motion, `vite-plugin-pwa`. API types are generated from FastAPI's OpenAPI schema.
- Backend: FastAPI, organized by feature folders. PostgreSQL with SQLAlchemy 2.0 async and Alembic.
- Background work: separate Taskiq worker and scheduler on Redis. A one-minute cron tick finds due Digests.
- Auth: email + password (Argon2), httpOnly cookie session, roles `user` and `admin`, one origin behind a reverse proxy.
- Delivery: one Digest per day with all Picks. Channels are adapters (email, SMS, Telegram, WhatsApp, web push).
- Catalog: one shared Recipe catalog, written by scrapers and admins. Keep `owner_id` nullable on Recipe for private user recipes later.
- Tooling: monorepo (`backend/`, `frontend/`, `deploy/`), uv, Ruff, mypy, pytest against real Postgres, pydantic-settings.

## Open

- Email and SMS providers.
- Exact queue-adjacent libraries to pin (check current docs when adding).
- Scraper source sites and their legal terms.
