import { describe, expect, it } from "vitest"
import { validateDocs, type DocsInput } from "./validate"

const schema = {
  type: "object",
  additionalProperties: true,
  required: ["schema_version", "id", "type", "title", "status", "created", "updated"],
  properties: {
    schema_version: { type: "integer", const: 1 },
    id: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
    type: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
    title: { type: "string", minLength: 1 },
    status: { enum: ["draft", "active", "archived"] },
    created: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
    updated: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
    supersedes: { type: "array", items: { type: "string" }, uniqueItems: true },
    superseded_by: { type: "string" },
  },
}

const doc = (fields: Record<string, unknown>, body = "Body\n") => {
  const yaml = Object.entries(fields)
    .map(
      ([key, value]) =>
        `${key}: ${Array.isArray(value) ? `[${value.join(", ")}]` : String(value)}`,
    )
    .join("\n")
  return `---\n${yaml}\n---\n\n${body}`
}

const base = {
  schema_version: 1,
  type: "guide",
  status: "active",
  created: "2026-01-01",
  updated: "2026-01-01",
}

function input(overrides: Partial<DocsInput>): DocsInput {
  return {
    schema,
    registry: { reserved: [] },
    files: [],
    index: "",
    archiveIndex: "",
    ...overrides,
  }
}

function errorsFor(overrides: Partial<DocsInput>): string[] {
  const result = validateDocs(input(overrides), { checkIndexes: false })
  return result.errors
}

describe("validateDocs", () => {
  it("accepts a valid active document and builds the index", () => {
    const result = validateDocs(
      input({
        files: [
          {
            path: "guides/intro.md",
            text: doc({ ...base, id: "intro", title: "Intro" }),
          },
        ],
      }),
    )
    const errors = result.errors.filter((error) => !error.includes("stale"))
    expect(errors).toEqual([])
    expect(result.index).toContain(
      "| guide | [intro](./guides/intro.md) | Intro | 2026-01-01 |",
    )
  })

  it("rejects missing frontmatter", () => {
    expect(errorsFor({ files: [{ path: "a.md", text: "# No frontmatter\n" }] })).toEqual([
      "a.md: missing YAML frontmatter",
    ])
  })

  it("rejects schema-invalid frontmatter", () => {
    const errors = errorsFor({
      files: [{ path: "a.md", text: doc({ ...base, id: "Bad ID", title: "T" }) }],
    })
    expect(errors.some((error) => error.startsWith("a.md: /id"))).toBe(true)
  })

  it("rejects duplicate ids", () => {
    const errors = errorsFor({
      files: [
        { path: "a.md", text: doc({ ...base, id: "same", title: "A" }) },
        { path: "b.md", text: doc({ ...base, id: "same", title: "B" }) },
      ],
    })
    expect(errors.some((error) => error.includes('duplicate id "same"'))).toBe(true)
  })

  it("rejects a reserved id being reused", () => {
    const errors = errorsFor({
      registry: { reserved: ["retired"] },
      files: [{ path: "a.md", text: doc({ ...base, id: "retired", title: "T" }) }],
    })
    expect(
      errors.some((error) => error.includes("reserved for a retired document")),
    ).toBe(true)
  })

  it("rejects an archived document outside docs/archive/", () => {
    const errors = errorsFor({
      files: [
        { path: "a.md", text: doc({ ...base, id: "a", title: "A", status: "archived" }) },
      ],
    })
    expect(errors).toEqual(['a.md: status "archived" must live under docs/archive/'])
  })

  it("rejects a non-archived document under docs/archive/", () => {
    const errors = errorsFor({
      files: [{ path: "archive/a.md", text: doc({ ...base, id: "a", title: "A" }) }],
    })
    expect(errors).toEqual([
      'archive/a.md: documents under docs/archive/ must have status "archived"',
    ])
  })

  it("rejects a one-sided supersession link", () => {
    const errors = errorsFor({
      files: [
        {
          path: "archive/old.md",
          text: doc({
            ...base,
            id: "old",
            title: "Old",
            status: "archived",
            superseded_by: "new",
          }),
        },
        { path: "new.md", text: doc({ ...base, id: "new", title: "New" }) },
      ],
    })
    expect(errors.some((error) => error.includes('superseded_by "new"'))).toBe(true)
  })

  it("accepts a two-sided supersession link", () => {
    const errors = errorsFor({
      files: [
        {
          path: "archive/old.md",
          text: doc({
            ...base,
            id: "old",
            title: "Old",
            status: "archived",
            superseded_by: "new",
          }),
        },
        {
          path: "new.md",
          text: doc({ ...base, id: "new", title: "New", supersedes: ["old"] }),
        },
      ],
    })
    expect(errors).toEqual([])
  })

  it("rejects superseding a document that is still active", () => {
    const errors = errorsFor({
      files: [
        {
          path: "old.md",
          text: doc({
            ...base,
            id: "old",
            title: "Old",
            superseded_by: "new",
          }),
        },
        {
          path: "new.md",
          text: doc({ ...base, id: "new", title: "New", supersedes: ["old"] }),
        },
      ],
    })
    expect(
      errors.some((error) =>
        error.includes('supersedes "old", but old.md is "active", not archived'),
      ),
    ).toBe(true)
  })

  it("rejects a superseded document that was never archived", () => {
    const errors = errorsFor({
      files: [
        {
          path: "old.md",
          text: doc({
            ...base,
            id: "old",
            title: "Old",
            superseded_by: "new",
          }),
        },
      ],
    })
    expect(
      errors.some((error) =>
        error.includes(
          'a superseded document must be archived (status "archived" under docs/archive/), but it is "active"',
        ),
      ),
    ).toBe(true)
  })

  it.each([["a"], ["a", "b", "c"]])("rejects a supersession cycle from %s", (...ids) => {
    const files = ids.map((id, index) => ({
      path: `archive/${id}.md`,
      text: doc({
        ...base,
        id,
        title: id,
        status: "archived",
        supersedes: [ids[(index + ids.length - 1) % ids.length]],
        superseded_by: ids[(index + 1) % ids.length],
      }),
    }))
    expect(errorsFor({ files })).toEqual([
      'archive/a.md: supersession cycle involving "a"',
    ])
  })

  it("rejects a supersedes reference to an unknown id", () => {
    const errors = errorsFor({
      files: [
        {
          path: "new.md",
          text: doc({ ...base, id: "new", title: "New", supersedes: ["ghost"] }),
        },
      ],
    })
    expect(errors).toEqual(['new.md: supersedes unknown id "ghost"'])
  })

  it("excludes drafts from the index", () => {
    const result = validateDocs(
      input({
        files: [
          {
            path: "draft.md",
            text: doc({ ...base, id: "draft", title: "Draft", status: "draft" }),
          },
        ],
      }),
    )
    expect(result.index).not.toContain("draft")
  })

  it("escapes pipe characters in titles so the table stays intact", () => {
    const result = validateDocs(
      input({
        files: [
          {
            path: "a.md",
            text: doc({ ...base, id: "a", title: "A | tricky title" }),
          },
        ],
        index: "",
        archiveIndex: "",
      }),
    )
    expect(result.errors.some((error) => error.includes("stale"))).toBe(true)
    expect(result.index).toContain("A \\| tricky title")
    // The row still has exactly the table's column count.
    const row = result.index.split("\n").find((line) => line.includes("tricky title"))
    expect(row?.split(" | ").length).toBe(4)
  })

  it("keeps a literal backslash next to a pipe inside the title cell", () => {
    const result = validateDocs(
      input({
        files: [
          {
            path: "a.md",
            text: doc({ ...base, id: "a", title: String.raw`A \| title` }),
          },
        ],
      }),
    )
    expect(result.index).toContain(
      String.raw`| guide | [a](./a.md) | A \\\| title | 2026-01-01 |`,
    )
  })

  it("formats a multilingual title as one Markdown table cell", () => {
    const result = validateDocs(
      input({
        files: [
          {
            path: "guide.md",
            text: doc({
              ...base,
              id: "guide",
              title: JSON.stringify("中文指南 🤖\n下一行"),
            }),
          },
        ],
      }),
    )
    expect(result.index).toContain(
      "| guide | [guide](./guide.md) | 中文指南 🤖 下一行 | 2026-01-01 |",
    )
  })

  it("flags a stale index", () => {
    const result = validateDocs(
      input({
        files: [{ path: "a.md", text: doc({ ...base, id: "a", title: "A" }) }],
        index: "outdated",
        archiveIndex: "outdated",
      }),
    )
    expect(result.errors.some((error) => error.includes("docs/index.md is stale"))).toBe(
      true,
    )
    expect(
      result.errors.some((error) => error.includes("docs/archive/index.md is stale")),
    ).toBe(true)
  })
})
