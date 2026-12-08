# Repository guidance

This repository is an upstream-first TypeScript starter built on Bun workspaces and Turborepo. The common baseline is TypeScript, Bun, and Zod; the TanStack Start web application and shared shadcn/ui package are optional capabilities. Keep the implementation close to documented upstream conventions and avoid creating a custom project generator or a second template tree.

- Use Bun workspaces and the committed lockfile. Do not introduce a second package manager. Run `bun install` after changing workspace manifests.
- `README.md` is generated: edit `rill-compiler.json` and run `bun run readme:build`; never hand-edit the README. `bun run check:readme` fails on drift and runs inside `bun run verify:fast`. The compiler is installed at an exact released version from Rill Framework's GitHub Releases, not from npm.
- Follow TanStack Start, Base UI, shadcn/ui, Tailwind CSS, and Turborepo APIs and generated structure when the Web workspace is present.
- Keep the default starter small. Add persistence, authentication, APIs, and cloud bindings only when the starter itself needs them.
- Keep deployable applications in `apps/` and genuinely shared code in `packages/`. `packages/core` holds contracts used by every project type; shared UI stays in `packages/ui` only for Web projects.
- Keep Web runtime, UI, and browser tooling in the Web workspaces. Core checks must pass after `apps/web` and `packages/ui` are removed, without installing Playwright, axe-core, or Chromium.
- Run `bun run verify:fast` locally before opening a PR and `bun run verify` for core integration. Use `bun run verify:web` only when the Web workspace exists. All phases include Markdown and documentation checks. Use the [hosted fallback](.github/workflows/ci.yml) only when the required environment is unavailable locally.
- Pre-commit checks are staged-only: formatting and lint run on staged files, and Commitlint checks the message. Full-repository Knip, rev-dep, and audit checks belong to `bun run verify`, not to every commit.
- Maintained documentation lives in `docs/`. Read `docs/index.md` first, then only the active documents relevant to the task. Do not read `docs/archive/` unless supersession or decision history matters. Keep the owning document and its embedded Mermaid diagrams current when product behavior, data or API contracts, or architecture boundaries change, and run `bun run docs:index` after adding or moving a document.
- Keep third-party license notices current when core or Web dependencies change, and remove the Web section when the Web workspaces are removed.

The optional [Rill Framework](https://github.com/hughzadora/rill-framework) repository provides the agent project-development framework and design used to develop Rill Starter. It is not required to install, run, or modify this starter.
