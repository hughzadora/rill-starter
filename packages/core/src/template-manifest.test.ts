import { describe, expect, it } from "vitest"
import { validateTemplateManifest } from "./template-manifest"

const manifest = {
  name: "rill-starter",
  version: "0.2.0",
  private: true,
  workspaces: ["apps/*", "packages/*"],
  packageManager: "bun@1.4.5",
  engines: { node: ">=22.12.0" },
}

describe("validateTemplateManifest", () => {
  it("accepts the template manifest", () => {
    const result = validateTemplateManifest(manifest)
    expect(result).toEqual({
      ok: true,
      manifest: {
        name: "rill-starter",
        version: "0.2.0",
        private: true,
        workspaces: ["apps/*", "packages/*"],
        packageManager: "bun@1.4.5",
        engines: { node: ">=22.12.0" },
      },
    })
  })

  it("accepts a prerelease template version", () => {
    const result = validateTemplateManifest({ ...manifest, version: "1.0.0-beta.1" })
    expect(result.ok).toBe(true)
  })

  it("accepts build metadata", () => {
    const result = validateTemplateManifest({ ...manifest, version: "1.2.3+build.7" })
    expect(result.ok).toBe(true)
  })

  it("rejects a non-SemVer template version", () => {
    const result = validateTemplateManifest({ ...manifest, version: "latest" })
    expect(result).toEqual({
      ok: false,
      issues: ["version: version must be SemVer"],
    })
  })

  it("rejects numeric identifiers with leading zeros", () => {
    const result = validateTemplateManifest({ ...manifest, version: "01.2.3" })
    expect(result).toMatchObject({
      issues: ["version: version must be SemVer"],
    })
  })

  it("rejects an empty prerelease identifier", () => {
    const result = validateTemplateManifest({ ...manifest, version: "1.2.3-.." })
    expect(result).toMatchObject({
      issues: ["version: version must be SemVer"],
    })
  })

  it("rejects a non-private template", () => {
    const result = validateTemplateManifest({ ...manifest, private: false })
    expect(result.ok).toBe(false)
    expect(result).toMatchObject({
      issues: ["private: Invalid input: expected true"],
    })
  })

  it("rejects an unpinned package manager", () => {
    const result = validateTemplateManifest({ ...manifest, packageManager: "bun" })
    expect(result.ok).toBe(false)
    expect(result).toMatchObject({
      issues: ["packageManager: packageManager must pin a Bun version"],
    })
  })

  it("rejects an empty workspace list", () => {
    const result = validateTemplateManifest({ ...manifest, workspaces: [] })
    expect(result.ok).toBe(false)
    expect(result).toMatchObject({
      issues: ["workspaces: Too small: expected array to have >=1 items"],
    })
  })
})
