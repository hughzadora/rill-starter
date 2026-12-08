---
schema_version: 1
id: documentation
type: guide
title: Documentation lifecycle
status: active
created: 2026-12-05
updated: 2026-12-08
---

# Documentation lifecycle

`docs/` holds the project's maintained Markdown documentation. Each maintained document starts with YAML frontmatter validated against [`frontmatter.schema.json`](../frontmatter.schema.json). The index and archive listing are generated; do not edit them by hand.

`README.md` is generated too, but from [`rill-compiler.json`](../../rill-compiler.json) rather than `docs/`. Edit the input document, then run `bun run readme:build`; `bun run check:readme` fails when the committed README and the render disagree.

## Write a document

1. Create a Markdown file under `docs/` (not under `docs/archive/` unless it is archived).
2. Add frontmatter with `schema_version`, `id`, `type`, `title`, `status`, `created`, and `updated`. Use a lowercase kebab-case `id` that has never been used before.
3. Keep Mermaid diagrams as fenced blocks inside the document that owns the content. Do not add `.mmd` files or a separate diagrams directory.
4. Run `bun run docs:index` when an index needs updating. The local verification phase checks the documents and indexes.

## States

- `draft` — work in progress, excluded from the index and from default agent reading.
- `active` — current guidance, listed in [`index.md`](../index.md).
- `archived` — no longer current, moved under `docs/archive/` and listed only in the [archive index](../archive/index.md).

## Superseding a decision

Do not rewrite an accepted decision that materially changed. Create the replacement document, set `supersedes` on the new document and `superseded_by` on the old one, move the old document under `docs/archive/` with `status: archived`, and add its ID to `reserved` in [`id-registry.json`](../id-registry.json) if the file is removed. Both sides of the link are required, and the chain must be acyclic.

## Keeping documents current

A change that alters product behavior, data or API contracts, or architecture boundaries must update the owning Markdown and its embedded Mermaid diagrams in the same change. A schema or code change alone does not discharge this. Archived documents are never current implementation requirements.

This document is starter content. Replace it with your project's own guidance.
