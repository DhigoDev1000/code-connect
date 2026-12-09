# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

pnpm workspace monorepo (`pnpm-workspace.yaml` → `apps/*`) with two apps that are still close to their scaffolds:

- `apps/api` (package `api`): NestJS 12 backend, ESM only, tests on Vitest, linted with oxlint (type-aware), formatted with Prettier (single quotes, trailing commas).
- `apps/web` (package `web`): React 19 + Vite 8 + TypeScript SPA, linted with oxlint. It has no test setup yet.

The two apps share no code or packages. The web app does not call the API yet, and there is no dev proxy in `apps/web/vite.config.ts`.

`apps/api` has its own `CLAUDE.md`, which imports `apps/api/AGENTS.md`. Read it before working on the API. It covers Nest 12 specifics (prefer first-party `@nestjs/*` packages, Standard Schema validation, ESM import rules) and the NestJS Observe telemetry setup.

## Commands

Run from the repo root:

```bash
pnpm install
pnpm dev            # web (Vite) and api (nest --watch) in parallel
pnpm dev:web        # web only
pnpm dev:api        # api only (nest start --watch), port $PORT or 3000
pnpm build          # build every app
pnpm lint           # oxlint in every app
pnpm test           # api unit tests (Vitest)
```

Run any other app script through the filters `pnpm api <script>` / `pnpm web <script>`:

```bash
pnpm api test:e2e                                # api e2e tests (test/*.e2e-spec.ts)
pnpm api test src/app.controller.spec.ts         # a single test file
pnpm api test -t "Hello World"                   # tests whose name matches
pnpm api test:watch
pnpm api format                                  # prettier on src/ and test/
pnpm web preview                                 # serve the production build
```

## API conventions that differ from older Nest projects

- ESM only (`"type": "module"`): relative imports must end in `.js` (`./app.module.js`), use `import.meta.dirname` (no `__dirname`), and top-level `await` is used in `main.ts`.
- Tests use Vitest with globals: mock with `vi.fn()`, not `jest.fn()`. Unit specs sit next to the code as `*.spec.ts`; e2e specs are in `test/` and run with `vitest.config.e2e.ts`.
- `src/app.module.ts` creates `ObserveModule` / `ObserveInstrument` through `createObserveModule()`, and `main.ts` passes `ObserveInstrument` to `NestFactory.create`. Keep that wiring when you restructure modules. Telemetry stays off until `OBSERVE_APP_KEY` / `OBSERVE_APP_SECRET` are set in `apps/api/.env` (gitignored).
- oxlint runs with `typescript/no-floating-promises` as an error, so await or explicitly handle every promise.

## API design: REST

Every endpoint in `apps/api` must follow REST principles:

- **Resources, not actions.** URLs name resources with plural nouns in kebab-case: `/users`, `/users/:id`, `/users/:id/posts`. No verbs in paths (`/getUsers`, `/posts/:id/delete` are wrong). Nest at most one level deep. If something isn't a sub-resource, use a top-level resource with a query filter (`/posts?authorId=…`).
- **The HTTP method carries the intent:**
  - `GET` reads and never changes state.
  - `POST` on a collection creates.
  - `PUT` replaces the whole resource and is idempotent.
  - `PATCH` updates part of it.
  - `DELETE` removes it and is idempotent.
- **Status codes:**
  - `200` for a read or update that returns a body.
  - `201` for a create, with a `Location` header pointing to the new resource and the resource in the body.
  - `204` for a success with no body (typically `DELETE`).
  - `400` for malformed input, `422` when the input is well formed but fails validation, `401` when the caller isn't authenticated, `403` when they aren't allowed.
  - `404` when the resource doesn't exist, `409` for a conflict (duplicate, version clash).
  - Never return `200` with an error inside the body.

  In Nest, set these with `@HttpCode()`, `@Header()` or the built-in `HttpException` subclasses (`NotFoundException`, `ConflictException`, …).
- **Representations:** JSON in and out, with camelCase fields. Return the resource itself, not a wrapper like `{ success, data }`. Errors share one shape across the app. Use Nest's default exception body, or a single global exception filter if it needs to change.
- **Collections:** filtering, sorting and pagination go in query params (`?page=1&limit=20&sort=-createdAt`), never in path segments or the request body of a `GET`. Paginated responses state how to reach the other pages, for example `{ items, total, page, limit }` or `Link` headers.
- **Stateless:** each request carries everything it needs, including auth (e.g. a bearer token). No server-side session state between requests.
- **Validation at the edge:** validate params, query and body with a schema (`StandardSchemaValidationPipe` with Zod or similar; see `apps/api/AGENTS.md`). Organise code by feature module (`users/`, `posts/`) with its controller, service and DTOs or schemas.
- **Changes that break clients** (renaming or removing fields, changing semantics) need a new version through Nest's URI versioning (`/v2/...`). Don't change an existing contract in place.

## Frontend: atomic design, Tailwind, tests

**Not set up yet:** `apps/web` doesn't have Tailwind or a test runner installed. It still uses `App.css` / `index.css`. Before adding the first components, install:

- Tailwind CSS v4 through `@tailwindcss/vite`.
- Vitest with `jsdom`, `@testing-library/react`, `@testing-library/user-event` and `@testing-library/jest-dom`.

Then add `test` / `test:watch` scripts to `apps/web/package.json` and point the root `test` script at both apps.

- **Atomic design.** Components live in `apps/web/src/components/` under:
  - `atoms/`: smallest building blocks (Button, Input, Avatar). No business logic, no data fetching.
  - `molecules/`: small groups of atoms with one job (SearchField, FormField).
  - `organisms/`: larger sections made of molecules and atoms (Header, PostCard, CommentList).
  - `templates/`: page layouts with slots and no real data.
  - `pages/`: templates filled with real data. Data fetching and state wiring live only here.

  A level imports only from its own level or the levels below it, never from above. Each component gets its own folder: `Button/Button.tsx`, `Button/Button.test.tsx`, `Button/index.ts`.
- **Tailwind for all styling.** Use utility classes in JSX. Don't add new `.css` files or inline `style` objects. Global CSS holds only the Tailwind import and theme tokens (`@theme`). Variants such as size or intent come from props that map to class sets, not from ad-hoc class strings passed in by callers.
- **Every component has a test** next to it (`*.test.tsx`) that covers its essential use:
  - It renders with its required props.
  - Its main interaction works (click, typing, submit calls the right callback).
  - Each meaningful variant or state shows correctly (disabled, error, empty).

  Query by role or label with Testing Library (`getByRole`, `getByLabelText`), not by class names or test IDs, and use `user-event` for interactions. A component change without a matching test change is incomplete.

## Git: Conventional Commits

Both apps follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

- **type:** `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style` (formatting only), `build` (deps, tooling), `ci`, `chore`, `revert`.
- **scope:** `api` or `web` for changes to one app, `repo` for root or workspace changes. Leave the scope out only when a change truly spans everything.
- **description:** imperative mood, lowercase, no trailing period, at most about 72 characters (`feat(api): add pagination to GET /posts`).
- **breaking changes:** put `!` after the type or scope (`feat(api)!: …`) and add a `BREAKING CHANGE:` footer explaining what clients must change.
- One logical change per commit. Don't mix `api` and `web` changes in one commit unless they're a single feature that only works together.
