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

For local verification, choose the [tier](#verification-tiers) that covers the change. The complete suite is available via:

```sh
bun run verify
```

The full `verify` tier runs formatting, lint, type checking, workspace architecture and unused-code checks, unit tests, security audit, and a production build without requiring Chromium. The faster tiers omit some full-repository checks. Playwright browser tests run separately against the production preview (not the development server). Browser coverage includes keyboard navigation, clipboard success and failure recovery, mobile overflow, and automated WCAG 2.2 A/AA checks on desktop and mobile. Playwright requires its supported browser and operating-system libraries. If the browser cannot launch because system libraries are missing, use the official Playwright OS dependency instructions for your platform; no custom browser runtime is included.

Run `bun run format` to format source files with Oxfmt and Markdown with [rumdl](https://github.com/rvben/rumdl). `bun run format:check` checks both without rewriting files. `bun run lint` includes Markdown lint; run `bun run lint:markdown` to check Markdown on its own. Bun installs the pinned rumdl version with the other development dependencies. Lefthook runs staged-only format and lint checks before commits and Commitlint validates commit messages; the supported hook manager restores unstaged content before fixes are staged.

## Verification tiers

- `bun run verify:fast` runs formatting, source and Markdown lint, type checks, and workspace and script unit tests. It does not require a browser.
- `bun run verify:affected` uses Turbo's affected package scope, then runs repository-wide formatter, script, architecture, unused-code, and documentation checks.
- `bun run verify` runs the fast checks, full architecture/unused-code/docs checks, `bun audit`, and the production build. Choose this tier when the parent integration scope or the stated risk of an independent change warrants full coverage. It is not the default for every child issue or PR.
- `bun run test:e2e` runs Playwright against the production preview for material UI or user-journey changes, or when acceptance explicitly requires it. Reuse an installed browser; `bun run setup:browser` is an explicit one-time setup. If required locally and unavailable, use CI as a fallback.

Select checks from the issue's native GitHub relationships, approved scope, change impact, acceptance criteria, and evidence freshness. Required branch checks always apply. Record checks run or reused with the candidate SHA, and explain any skipped checks.

- **Documentation-only child:** use `bun run check:docs` and `bun run lint:markdown` as applicable; do not default to the application suite.
- **Shared-contract child:** test the contract and affected callers. If the approved contract must change, pause until the parent records its decision, affected issues, and which evidence is stale.
- **Parent integration:** combine checks across included deliverables and their interfaces on the integration candidate. Child results apply to their own SHAs and do not replace integration evidence. The parent owns shared contracts, delivery order, downstream impact, and integration acceptance.
- **Independent high-risk work:** explain why focused checks are insufficient before escalating to the full suite, for example for a shared runtime upgrade with weak isolated coverage.

For multi-step work, keep the harness-native TODO current. The parent issue keeps a short handoff summary linking completed and remaining children, the current and next item, blockers, and the latest candidate and check evidence. Each child owns its acceptance and detailed evidence. Use parent/sub-issue links for ownership and `blocked-by` only for real execution dependencies. TODO status is not completion evidence.

For one application's scoped checks, pass a Turbo filter, for example `bun run turbo lint typecheck test build --filter=web`. Run the workspace architecture and unused-code checks independently when needed:

```sh
bun run check:architecture
bun run check:unused
```

The architecture check enforces the current `apps/` → `packages/` dependency direction, rejects circular dependencies, and checks that imports resolve. Render a dependency graph with dependency-cruiser's native reporters when needed, for example `bunx depcruise --output-type mermaid --include-only '^apps/|^packages/' apps packages`. Knip checks unused source files, internal exports, and dependencies. Package exports are treated as public API by default; Knip can optionally report unused export subpaths when that policy is useful for a workspace. The shared UI workspace keeps shadcn's `./hooks/*` export mapping so generated hooks have a supported import path; Knip reports a configuration hint for this mapping until the first hook file is generated. Both tools use static analysis, so dynamically loaded modules and runtime-generated references may need an explicitly justified configuration update.

## GitHub workflow

Use the GitHub Issue as the task record. The repository provides feature, bug, and engineering-task forms for GitHub's issue chooser and a pull request template. Each form sets a native Issue Type (`Feature`, `Bug`, `Task`). In the terminal, supply the issue title and Markdown body directly; do not rely on `gh issue create` to render YAML forms. Express type, priority, and workstream through native Issue Type and Issue Fields, relationships through sub-issue and blocked-by/blocking links, and active work through a linked branch. Labels are auxiliary classification only. No GitHub Projects board, Projects token scope, or desktop app is needed.

Run the examples from a checkout of your repository. Set `repo` to its `OWNER/REPO`, `issue` to the actual issue number, `base` to the intended target branch, and `branch` to a task branch name. For a new issue, set `title` to the issue title and `issue_body` to the path to its Markdown body.

```sh
gh issue list -R "$repo"
gh api --paginate "repos/$repo/milestones?state=open" --jq '.[] | {number, title}'
gh issue create -R "$repo" --title "$title" --body-file "$issue_body" --type Feature
gh issue view "$issue" -R "$repo" --json number,url,state,issueType,labels,milestone
```

Write the problem, scope, and acceptance criteria in the issue body. Set the type with `--type Feature|Bug|Task` and the milestone with `--milestone`. For relationships, use the flag that matches the command: `gh issue create` accepts `--parent`, `--blocked-by`, and `--blocking`; `gh issue edit` accepts `--parent`, `--add-sub-issue`, `--add-blocked-by`, and `--add-blocking`. Set repository Issue Fields such as priority and workstream with the GraphQL mutation below. Labels remain auxiliary (for example area or scope) and must not stand in for type, fields, or relationships.

Issue Type IDs and Issue Field option IDs are repository-scoped, so read them before writing. The mutations need the issue's node ID (`gh api "repos/$repo/issues/$issue" --jq .node_id`):

```sh
gh api graphql -f query='query($owner:String!,$name:String!){
  repository(owner:$owner,name:$name){
    issueTypes(first:20){nodes{id name isEnabled}}
    issueFields(first:20){nodes{__typename ... on IssueFieldSingleSelect{id name options{id name}}}}
  }
}' -f owner="${repo%/*}" -f name="${repo#*/}"

gh api graphql -f query='mutation($i:ID!,$t:ID!,$f:ID!,$o:ID!){
  updateIssueIssueType(input:{issueId:$i,issueTypeId:$t}){issue{number issueType{name}}}
  setIssueFieldValue(input:{issueId:$i,issueFields:[{fieldId:$f,singleSelectOptionId:$o}]}){issue{number}}
}' -f i="$issue_node_id" -f t="$issue_type_id" -f f="$field_id" -f o="$option_id"
```

Verify native metadata and relationships by reading them back; an empty `issueType` or missing field values are gaps, not defaults. Record the sub-issue, parent, and blocked-by/blocking links that actually apply — an independent issue legitimately has none.

```sh
gh api graphql -f query='query($o:String!,$r:String!,$n:Int!){
  repository(owner:$o,name:$r){issue(number:$n){
    number issueType{name}
    issueFieldValues(first:10){nodes{__typename ... on IssueFieldSingleSelectValue{field{... on IssueFieldSingleSelect{name}} name}}}
    parent{number} subIssues(first:10){nodes{number}}
    blockedBy(first:10){nodes{number repository{nameWithOwner}}}
    blocking(first:10){nodes{number repository{nameWithOwner}}}
    linkedBranches(first:10){nodes{ref{name}}}
  }}
}' -f o="${repo%/*}" -f r="${repo#*/}" -F n="$issue"
```

Sub-issue and blocked-by/blocking links work across repositories; pass an issue URL when the target is in another repository. Create a sub-issue only when a real parent-child hierarchy exists, not merely to pair related work. Use the GraphQL `addSubIssue` and `addBlockedBy` mutations only where the CLI cannot express the link. Once a PR connects, `linkedBranches` may become empty (observed in this project, not a documented guarantee), so establish the Issue → PR link from the issue's `ConnectedEvent` and confirm the PR targets it with `closingIssuesReferences` plus the verified head SHA:

```sh
gh api "repos/$repo/issues/$issue/timeline" --paginate --jq '.[] | select(.event=="connected") | {type:.subject.type, number:.subject.number, state:.subject.state}'
gh pr view "$pr" -R "$repo" --json headRefOid,closingIssuesReferences --jq '{head:.headRefOid, closes:[.closingIssuesReferences[].url]}'
```

Check for an existing linked branch with `gh issue develop "$issue" -R "$repo" --list`. To resume an existing task in the same repository, set `branch` to the listed branch name, run `git fetch origin`, then `git switch "$branch"` (or `git switch --track "origin/$branch"` if it does not exist locally). If no task branch exists, create one before implementing the change:

```sh
gh issue develop "$issue" -R "$repo" --base "$base" --name "$branch" --checkout
gh issue develop "$issue" -R "$repo" --list
```

In either case, run `git status --short --branch` and verify you are on the linked branch before editing.

Stage only the task's files and commit with an issue reference such as `Refs #7`. After local verification, push the branch and open a PR using a body file populated from `.github/pull_request_template.md`. Replace the placeholder with a closing reference such as `Closes #7`, one per issue, or use `Closes OWNER/REPO#7` for an issue in another repository. GitHub processes closing keywords in the PR body when it targets the default branch; for other targets, document the expected follow-up instead of assuming the issue will close.

```sh
git push -u origin "$branch"
gh pr create -R "$repo" --base "$base" --head "$branch" --title "$pr_title" --body-file "$pr_body"
gh pr view "$pr" -R "$repo" --json baseRefName,headRefOid,closingIssuesReferences,statusCheckRollup,state,mergeCommit
```

Set `pr` to the URL printed by `gh pr create`. Verify that `headRefOid` matches the tested commit and the closing reference points to the originating issue, and confirm the PR appears in the issue's Development section rather than only in a text mention. Inspect required checks with `gh pr checks "$pr" -R "$repo" --required`; no reported checks is not a pass. After an authorized merge, confirm the PR is `MERGED`, record the merge SHA, and recheck the issue state with `gh issue view`. Keep decisions, evidence, and blockers in the issue.

Maintain the pull request's own metadata too, not only the issue's. Issue Type and Issue Fields stay on the issue: GitHub exposes neither on a `PullRequest`, and `gh pr edit` has no `--type` or field flags, so a label must not be substituted for them. The PR's applicable metadata is its auxiliary labels, milestone, assignees, reviewers, and closing issue link. Reuse the issue's `area:*` and `scope:*` labels, mirror the milestone when the change belongs to it, and assign or request review only for real ownership:

```sh
gh pr edit "$pr" -R "$repo" --add-label "$area_label" --add-label "$scope_label" --milestone "$milestone" --add-assignee "$owner" --add-reviewer "$reviewer"
gh pr view "$pr" -R "$repo" --json labels,milestone,assignees,reviewRequests,reviewDecision,closingIssuesReferences,statusCheckRollup
```

Read the metadata back. No reviewer requested, a pending review request, and an empty `reviewDecision` are different states, and none of them is a pass. An empty label, milestone, or assignee is a gap when the task calls for one; do not fill a field just to have a value.

For metadata that has no suitable high-level `gh` command, use the documented endpoint with `gh api` and verify the result with a fresh read. For example, the Issues REST endpoint accepts a repository-local milestone number with `gh api --method PATCH "repos/$repo/issues/$issue" -F "milestone=$milestone_number"`; prefer `gh issue edit --milestone` when it is available. Rill Starter disables the repository Projects feature. A consumer repository administrator may choose to do the same with `gh repo edit "$repo" --enable-projects=false` and verify it with `gh api "repos/$repo" --jq .has_projects`. Using this template does not silently change consumer repository settings.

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

Rill Starter is an experimental project template at version `0.1.0`; scaffold details and supported tooling may change as the template evolves. The pre-Rill scaffold at [`61c98a1`](https://github.com/hughzadora/rill-starter/commit/61c98a1595107c3dfd5fa2010e3c393150864112) passed a clean frozen install and full local verification on Node.js 26.14.0 and Bun 1.4.5. That evidence applies to the recorded commit, not this rename candidate. No release tag or GitHub Release is published yet.

## Product and documentation

- [Product blueprint](docs/product.md) — optional starter for recording product intent, workflows, acceptance criteria, open decisions, and related Mermaid diagrams. Replace its examples with approved product decisions or remove it.
- [Documentation index](docs/index.md) — canonical entry point for maintained project documentation.

## Contributing and security

Propose work through the [GitHub issue chooser](https://github.com/hughzadora/rill-starter/issues/new/choose), which provides feature, bug, and engineering-task forms. Pull requests should include scope and verification evidence; the [pull request template](.github/pull_request_template.md) shows the expected fields. Select checks based on issue scope and integration impact using the [verification tiers](#verification-tiers).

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
