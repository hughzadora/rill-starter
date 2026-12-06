# Rill Starter

*An upstream-first web starter built on the official TanStack Start and Turborepo ecosystem.*

---

Rill Starter is a project template, not an application framework, agent harness, project management platform, or ongoing dependency. The template is developed with Rill Framework; each project created from it owns its code and lifecycle independently.

The starter targets full-stack web applications. Other project types should use their own appropriate native tooling rather than inherit an irrelevant web stack. Rill Framework provides the agent project-development framework and design used to develop this template.

## Quick start

Requirements: mise. Tool versions are pinned in [`mise.toml`](mise.toml).

```sh
mise install
bun install --frozen-lockfile
bun run dev
```

Bun manages dependencies and the committed `bun.lock` is authoritative.

## Local CI

- **Before a PR:** `bun run verify:fast` checks formatting, lint, docs, types, and unit tests.
- **Integration candidate:** `bun run verify:integration` adds dependency checks, audit, build, and Chromium tests. Install Chromium once with `bun run setup:browser`.

If the required environment is unavailable locally, run [CI fallback](https://github.com/hughzadora/rill-starter/actions/workflows/ci.yml) on the candidate branch. It runs the same integration command. Markdown checks are included in both local phases.

## Template version

The root `package.json` is the authoritative Rill Starter template version; workspace package versions describe those packages independently. The current template version and its change history are recorded in `CHANGELOG.md`. SemVer uses these rules:

- **Major:** an incompatible scaffold, workspace, or supported toolchain change that requires consumer migration.
- **Minor:** a backward-compatible scaffold capability or supported tool added to new projects created from the template.
- **Patch:** backward-compatible fixes to the scaffold, its defaults, or its documentation.

Version tags use annotated Git tags (`v<version>`) on the exact verified `main` commit after the change is merged. Version tags are immutable; rollback references use separate names and never move a published version tag. GitHub Releases, npm publication, deployment, and automated release pipelines are not part of this policy. Identify a checkout with `git describe --tags --exact-match` when it is tagged, or read the root `package.json` and compare the checkout with the corresponding changelog entry.

## Workspace

```text
apps/
  web/                 TanStack Start application and browser tests
packages/
  ui/                  Shared shadcn/ui components and design tokens
docs/
  index.md             Generated entry point to active documentation
  guides/              Maintained Markdown documents
scripts/               Documentation validation and index generation
AGENTS.md              Repository-specific contribution guidance
turbo.json             Turborepo task graph
```

The web scaffold was created with the official shadcn/ui CLI using its TanStack Start monorepo template and Base UI primitives. Rill Starter does not maintain a custom project generator.

## Included by default

- Bun workspaces and Turborepo
- React, TypeScript, Vite 8, TanStack Start and Router
- shadcn/ui with Base UI, Tailwind CSS v4, Motion, and Geist
- Oxlint, Oxfmt, TypeScript checking, Vitest, Playwright, and axe-core accessibility checks
- A validated Markdown documentation system with a shared frontmatter schema, generated index, and archive
- A shared UI package with accessible button, badge, card, and tabs components
- Third-party license notices for application and browser-build dependencies
- Minimal repository guidance and a responsive example application

Hono, Zod, TanStack Query, Drizzle, Better Auth, and Cloudflare services are not preinstalled obligations. Add them only when a product requirement needs them and qualify the current upstream integration.

## Project independence

A project created from Rill Starter owns its code, configuration, data, infrastructure, and lifecycle. It does not need this repository, Rill Framework, Magpie, or a specific agent client at runtime. Use the upstream project directly when creating a new starter, then adapt the result to the product.

When adopting this template, replace the Rill Starter name and project description with the new product's identity. Replace or remove example content that does not describe the product. Add screenshots or badges only when they show the real product or link to a verified status; remove unverified placeholders. The [product blueprint](docs/product.md) and [documentation lifecycle guide](docs/guides/documentation.md) explain how to adapt the starter documents.

## Status

Rill Starter is an experimental project template at version `0.1.0`. See [CI runs](https://github.com/hughzadora/rill-starter/actions/workflows/ci.yml) for verification results.

## Product and documentation

- [Product blueprint](docs/product.md) — optional starter for recording product intent, workflows, acceptance criteria, open decisions, and related Mermaid diagrams. Replace its examples with approved product decisions or remove it.
- [Documentation index](docs/index.md) — canonical entry point for maintained project documentation.

## Contributing and security

Use the [issue chooser](https://github.com/hughzadora/rill-starter/issues/new/choose) to report bugs or propose changes. For pull requests, describe the change and link its issue when applicable.

Report vulnerabilities privately through [GitHub Security Advisories](https://github.com/hughzadora/rill-starter/security/advisories/new). Do not post vulnerability details in a public issue.

## Companion framework

[Rill Framework](https://github.com/hughzadora/rill-framework) is the agent project-development framework and design used to develop Rill Starter. The two projects dogfood each other: Rill Starter development uses Rill Framework, while real development feedback improves the framework.

Install the complete Rill Framework plugin through a native plugin marketplace:

- Claude Code: `/plugin marketplace add hughzadora/rill-framework`, then `/plugin install rill-framework@rill-framework`.
- Codex: `codex plugin marketplace add hughzadora/rill-framework --ref main`, then open `/plugins` and install the complete Rill Framework plugin.
- Oh My Pi (OMP): `/marketplace add hughzadora/rill-framework`, then `/plugin install rill-framework@rill-framework`.

See the [Rill Framework installation guide](https://github.com/hughzadora/rill-framework#install) for current host-specific steps. Rill Framework is optional for projects created from Rill Starter; those projects can continue independently.

## Notices and license

- [Third-party notices](THIRD-PARTY-NOTICES.md) — application and browser-build license inventory and bundled notice files.
- [MIT license](LICENSE).
