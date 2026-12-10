# Changelog

All notable changes to the Rill Starter template are documented here. The root `package.json` is the authoritative template version; application and package versions describe their own workspaces and do not set the template version.

## 0.2.1

### Fixed

- `bun run check:quality` no longer scans the generated Web build output under `apps/web/dist`. The gate enumerates source extensions and skips only `node_modules` and `.git`, so the compiled assets in `apps/web/dist` were scanned, reported 80 findings of shipped anti-bypass rules, and overflowed the scanner buffer.

### Changed

- The `rill-compiler` development dependency and lockfile now pin Framework `v0.4.0` instead of `v0.1.0`. The dependency is installed as an exact GitHub Release tarball, so this is a pinned-version upgrade and not a range.
- `v0.4.0` is backward compatible with this repository's configuration: the compiler schema still declares `schema_version` `1`, the only added property is the optional `identity.badges`, and with no badges declared the generated `README.md` renders identically. The release also ships an optional `rill-quality` CLI and a `quality/` payload; this template does not adopt them, and adopting them would add Semgrep and oasdiff as separate installs.

## 0.2.0

### Added

- A `packages/core` Zod contract package that validates the template manifest invariants, with tests and `bun run check:template`.
- `bun run check:typos` in the core fast gate, wiring the mise-pinned `typos` tool.
- Core and Web verification phases: `bun run verify` runs without Web or Chromium, and `bun run verify:web` builds and browser-tests only the Web workspace.
- Documented removal of the optional Web workspaces and their tooling.

### Changed

- Web delivery is optional. A non-Web project keeps the TypeScript, Bun and Zod baseline and passes the core gates after removing `apps/web` and `packages/ui`.
- The Web dev and preview servers listen on all interfaces, so the application is reachable over the local network.
- Playwright runs headless and installs only the Chromium headless shell, so Web tests do not download or launch the full browser.
- Playwright and axe-core moved from the root manifest to the Web workspace, so non-Web installs do not include browser tooling.
- Turborepo, Knip and rev-dep no longer hard-code Web workspace paths; rev-dep adds unresolved-import detection and fails on an empty workspace.
- The root TypeScript check now covers repository scripts in addition to workspace packages.
- The template manifest check enforces the SemVer 2.0.0 grammar, including prerelease and build metadata.
- `bun run verify` no longer runs a build phase; the Web build runs in `bun run verify:web`, so the core gate never depends on a Web-only task.
- Pre-commit runs only staged formatting and lint; full-repository dependency, cycle and boundary checks run in `bun run verify`.
- The CI fallback runs core checks unconditionally and Web checks only when the Web workspace exists, with a cached Playwright browser.
- The committed lockfile root workspace name matches the root manifest.

### Removed

- Full-repository Knip and rev-dep checks from the pre-commit hook.

## 0.1.0

Initial version of the Rill Starter template.

### Added

- Runnable TanStack Start web starter with a shared UI workspace.
- Local presubmit and integration checks, with an on-demand GitHub Actions fallback.
- Knip for dependency and unused-code checks; rev-dep for circular imports and module boundaries.
- GitHub issue forms that set native Issue Types, plus a pull request template for scope and verification evidence.
- Schema-validated documentation index and archive lifecycle, plus a product-blueprint starter.
- Scoped verification guidance and validated Markdown authoring with rumdl.
- TypeScript 7.0.2 checking with native `tsc`, mise-pinned developer tools, and Lefthook with Commitlint.
- Documented template SemVer and immutable annotated Git tag policy.

### Changed

- Renamed the starter template and default application identity to Rill Starter.
- Documented its reciprocal development relationship with Rill Framework.
