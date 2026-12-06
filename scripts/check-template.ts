import { readFileSync } from "node:fs"
import { join } from "node:path"
import { validateTemplateManifest } from "@rill/core"

const manifest: unknown = JSON.parse(
  readFileSync(join(import.meta.dirname, "..", "package.json"), "utf8"),
)
const result = validateTemplateManifest(manifest)

if (!result.ok) {
  for (const issue of result.issues) console.error(`template: ${issue}`)
  process.exit(1)
}

console.log(`template: ok (${result.manifest.name} ${result.manifest.version})`)
