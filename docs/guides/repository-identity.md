---
schema_version: 1
id: repository-identity
type: guide
title: Repository identity
status: active
created: 2026-12-07
updated: 2026-12-07
---

# Repository identity

[`.github/repo-metadata.json`](../../.github/repo-metadata.json) is the one authority for the repository's public GitHub identity. Everything else either derives from it or is checked against it.

## Why a contract

A repository description, homepage, and topics drift quietly. They are edited in the GitHub UI, they are not reviewed like code, and nothing fails when they stop describing the project. The contract makes the intended identity reviewable in a pull request and checkable in CI or locally.

## What it owns

| Field | Kind | Written by sync |
| --- | --- | --- |
| `writable.description` | Writable | Yes |
| `writable.homepage` | Writable | Yes |
| `writable.topics` | Writable | Yes |
| `identity.name`, `identity.maturity` | Contract | No |
| `identity.version_source` | Contract | No |
| `readme_markers` | Contract | No |
| `assets.*` | Contract | No |
| `protected.*` | Protected | Never |
| `server_derived` | Read-only | Never |

`readme_markers` are literal strings the README must contain. `{name}`, `{maturity}`, and `{version}` are substituted from `identity` and the version read from `identity.version_source`, so the README status line cannot disagree with `package.json`.

## Commands

```sh
bun run check:metadata          # offline: schema, README marker, declared images
bun run check:metadata:remote   # the above plus a live comparison with GitHub
bun run check:metadata:sync     # write description, homepage, topics; read back
```

`check:metadata` runs inside `verify:fast`, so an invalid contract or a drifted status line fails the normal check.

`check:metadata:sync` is idempotent: it compares first, writes only the fields that differ, then re-fetches and verifies the result. It never writes `protected` settings or server-derived statistics. Those change only through an explicit decision in the GitHub UI.

## Drift and recovery

If `check:metadata:remote` reports drift, either the remote is stale (run the sync) or the contract is stale (edit the JSON, review it in a pull request, then sync). Never edit the remote by hand to silence the check.

## Social Preview

GitHub has no documented CLI or public API for uploading a Social Preview. [`.github/social-preview.png`](../../.github/social-preview.png) is the source of truth for the image, but a maintainer uploads it manually in **Settings → Social preview → Edit**. After upload, verify the rendered card on the repository page.

## Adapting the starter

When a project created from this template takes its own identity, replace the values in `repo-metadata.json` and the README status line together, update `identity.version_source` if the version moves, and regenerate or replace the declared images. The schema rejects unknown fields, so the contract cannot grow silently.
