# Project Guidelines

## Code Style
- Keep backend code in Go with gofmt formatting.
- Keep frontend code in TypeScript with Next.js App Router and Tailwind.
- Prefer small, focused functions and explicit dependency injection through constructors.

## Architecture
- This repository is a monorepo with two apps:
  - Backend in [be](be): Gin API using Clean Architecture.
  - Frontend in [fe](fe): Next.js 16 app consuming backend and PokéAPI.
- Backend layer boundaries:
  - Domain: [be/internal/domain](be/internal/domain)
  - Use cases: [be/internal/usecase](be/internal/usecase)
  - Infrastructure adapters: [be/internal/infrastructure](be/internal/infrastructure)
  - Delivery HTTP: [be/internal/delivery](be/internal/delivery)
- Avoid importing infrastructure from domain/usecase packages.

## Build and Test
- Backend:
  - Run tests: go test ./... (from [be](be))
  - Run app: go run main.go (from [be](be))
- Frontend:
  - Dev server: npm run dev (from [fe](fe))
  - Lint: npm run lint (from [fe](fe))
  - Build: npm run build (from [fe](fe))

## Conventions
- API routes are under /api/v1 in [be/internal/delivery/http/router/router.go](be/internal/delivery/http/router/router.go).
- For backend handlers, map validation/input errors to 400 and not-found to 404.
- Frontend data access should go through [fe/src/lib/pokemon.ts](fe/src/lib/pokemon.ts), which already normalizes backend and PokéAPI payloads.
- Keep SSR and SSG examples under:
  - [fe/src/app/ssr](fe/src/app/ssr)
  - [fe/src/app/ssg](fe/src/app/ssg)
- Dashboard listing is implemented at [fe/src/app/dashboard/page.tsx](fe/src/app/dashboard/page.tsx).

## Pitfalls
- Port 8080 may already be in use when starting backend; check for existing process or use PORT env var.
- The frontend has a local AGENTS override in [fe/AGENTS.md](fe/AGENTS.md) with Next.js version-specific notes; keep that guidance when editing frontend code.
