# Repository guidance

This repository is an upstream-generated TanStack Start and Turborepo web starter. Keep its implementation close to the documented upstream conventions and avoid creating a custom project generator.

- Use Bun workspaces and the committed lockfile. Do not introduce a second package manager.
- Follow TanStack Start, Base UI, shadcn/ui, Tailwind CSS, and Turborepo APIs and generated structure.
- Keep the default starter small. Add persistence, authentication, APIs, and cloud bindings only when the starter itself needs them.
- Keep deployable applications in `apps/` and genuinely shared UI in `packages/`.
- [CI](.github/workflows/ci.yml) runs fast verification on pull requests and full verification with browser tests on `main`. Use `bun run verify:fast` to reproduce PR checks locally; CI includes Markdown and documentation checks. Test affected behavior locally for changes that need it.
- Maintained documentation lives in `docs/`. Read `docs/index.md` first, then only the active documents relevant to the task. Do not read `docs/archive/` unless supersession or decision history matters. Keep the owning document and its embedded Mermaid diagrams current when product behavior, data or API contracts, or architecture boundaries change, and run `bun run docs:index` after adding or moving a document.
- Keep third-party license notices current when application or browser-build dependencies change.

The optional [Rill Framework](https://github.com/hughzadora/rill-framework) repository provides the agent project-development framework and design used to develop Rill Starter. It is not required to install, run, or modify this starter.
