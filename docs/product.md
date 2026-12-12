# Product blueprint

This file is starter content. Replace the examples with decisions for your product; remove sections that do not apply. Keep product intent and its Mermaid diagrams together here so the team can review the same source.

## Product intent

**Problem:** [Who has a problem, and what prevents them from solving it today?]

**Outcome:** [What should become possible or better?]

**Product boundary:** [What does this product own, and what remains outside it?]

## Goals and non-goals

### Goals

- [Observable outcome the product should achieve.]

### Non-goals

- [Explicitly excluded outcome or capability.]

## Target users

| User | Context | Need |
| --- | --- | --- |
| [User group] | [When and where they use the product] | [What they need to accomplish] |

## Primary workflows

Describe the user-visible workflows. Include the normal path and important errors, recovery, or handoffs.

Example journey, to be replaced with a real product workflow:

```mermaid
flowchart LR
  user[User] --> start[Start task]
  start --> action[Complete a step]
  action --> result[Reach intended outcome]
  action --> issue[Recoverable problem]
  issue --> retry[Retry or choose another path]
  retry --> action
```

## Product map

Use this map to show the product's main user-facing areas and how they relate. Rename or remove the example nodes as the product becomes clearer.

```mermaid
mindmap
  root((Product))
    User needs
    Core workflows
    Supporting capabilities
```

## Journey and state flow

Connect a primary user journey to its meaningful states, including recovery from an error where relevant.

```mermaid
stateDiagram-v2
  [*] --> Ready
  Ready --> InProgress: user starts workflow
  InProgress --> Complete: outcome achieved
  InProgress --> RecoverableError: a step fails
  RecoverableError --> InProgress: user retries
  Complete --> [*]
```

## Acceptance criteria

- [Observable behavior that demonstrates the intended outcome.]
- [Important failure and recovery behavior.]
- [Accessibility, privacy, or performance requirement where relevant.]

## Open decisions

- [Decision to resolve, who owns it, and what evidence is needed.]
