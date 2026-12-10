import { z } from "zod"

// Official SemVer 2.0.0 grammar (semver.org), anchored.
const semver = z
  .string()
  .regex(
    /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/u,
    "version must be SemVer",
  )
const bunVersion = z
  .string()
  .regex(/^bun@\d+\.\d+\.\d+$/u, "packageManager must pin a Bun version")

export const templateManifestSchema = z.object({
  name: z.string().min(1),
  version: semver,
  private: z.literal(true),
  workspaces: z.array(z.string().min(1)).min(1),
  packageManager: bunVersion,
  engines: z.object({ node: z.string().min(1) }).optional(),
})

export type TemplateManifest = z.infer<typeof templateManifestSchema>

export type TemplateManifestResult =
  | { ok: true; manifest: TemplateManifest }
  | { ok: false; issues: string[] }

export function validateTemplateManifest(input: unknown): TemplateManifestResult {
  const result = templateManifestSchema.safeParse(input)
  if (result.success) return { ok: true, manifest: result.data }
  return {
    ok: false,
    issues: result.error.issues.map(
      (issue) => `${issue.path.join(".") || "/"}: ${issue.message}`,
    ),
  }
}
