---
schema_version: 1
id: optional-web
type: guide
title: Optional Web delivery
status: active
created: 2026-12-06
updated: 2026-12-06
---

# Optional Web delivery

The common Rill Starter baseline is TypeScript, Bun, Zod, and mise. The TanStack Start application in `apps/web` and the shared shadcn/ui package in `packages/ui` are optional capabilities of the same template. A project that delivers through a CLI, an API, or another interface removes them instead of carrying an unused browser stack.

## Remove Web delivery

```sh
rm -rf apps/web packages/ui
bun install
```

`bun install` regenerates the lockfile so it no longer contains React, Vite, TanStack, Tailwind, Playwright, axe-core, or the UI workspace. `bun install --frozen-lockfile` applies only to an unmodified checkout.

After removal, also:

- Delete the "Optional Web application" section from `THIRD-PARTY-NOTICES.md`.
- Remove Web references from the project's own documentation.
- Keep `packages/core`; it holds the Zod contracts shared by every project type.

## Commands after removal

| Command                  | Behavior without Web                                                     |
| ------------------------ | ------------------------------------------------------------------------ |
| `bun run verify:fast`    | Formatting, lint, docs, template manifest, spelling, types, unit tests    |
| `bun run verify`         | Adds Knip, rev-dep, `bun audit`, and the workspace build                 |
| `bun run verify:web`     | Fails: no `web` workspace matched                                        |
| `bun run setup:browser`  | Fails: no `web` workspace matched                                        |
| `bun run test:e2e`       | Fails: no `web` workspace matched                                        |

The core phases never install Playwright or axe-core and never invoke Chromium. A missing Web workspace is reported instead of passing silently.

## Keep the gates real

- `packages/core` is the core type, lint, and test subject. Turbo runs its tasks; a zero-package Turbo run is not treated as a pass.
- rev-dep uses `failOnEmptyWorkspace`, so a workspace with no entry points fails instead of reporting success.
- Knip detects the remaining workspaces from the root manifest. Add a workspace to `knip.json` only when automatic detection cannot express its configuration.
- Full-repository Knip and rev-dep checks stay in `bun run verify`; pre-commit runs only staged formatting, lint, and the commit message check.
- Playwright installs only the Chromium headless shell (`playwright install chromium --only-shell`) and runs with `headless: true`, so Web tests do not download or launch the full browser. The dev and preview servers listen on all interfaces; Vite still rejects unknown hostnames through `server.allowedHosts`.

## Restore Web delivery

The Web workspaces are part of the template's Git history. Restore `apps/web` and `packages/ui` from the template commit, run `bun install`, then `bun run setup:browser` and `bun run verify:web`.
