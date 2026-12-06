import { MotionConfig, motion } from "motion/react"
import { ArrowUpRight, Check, Code2, Layers3, ShieldCheck, Workflow } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { QuickStart } from "./quick-start"

const technologyGroups = [
  {
    title: "Application",
    description: "A focused full-stack foundation.",
    technologies: ["React", "TypeScript", "TanStack Start", "TanStack Router", "Vite 8"],
  },
  {
    title: "Interface",
    description: "Accessible primitives, room for a distinct brand.",
    technologies: ["shadcn/ui", "Base UI", "Tailwind CSS v4", "Motion", "Geist"],
  },
  {
    title: "Engineering",
    description: "Fast feedback from local tools.",
    technologies: ["Bun", "Turborepo", "Oxlint", "Oxfmt", "Vitest", "Playwright"],
  },
]

const optionalTechnologies = [
  "TanStack Query",
  "Hono",
  "Zod",
  "Drizzle",
  "Better Auth",
  "Cloudflare Workers",
  "D1",
  "KV",
  "Queues",
  "R2",
  "Email Service",
]

const principles = [
  {
    icon: Code2,
    title: "Use proven tools",
    description:
      "Build on maintained upstream projects and documented conventions. Keep custom code focused on what makes your product different.",
  },
  {
    icon: Workflow,
    title: "Make quality repeatable",
    description:
      "Clear structure, strict types, fast local checks, and real browser tests make good engineering easier to deliver.",
  },
  {
    icon: ShieldCheck,
    title: "Design for people",
    description:
      "Accessible components and consistent interaction patterns create a dependable starting point without prescribing a brand.",
  },
]

function WorkspacePreview() {
  return (
    <div
      aria-hidden="true"
      className="border-border bg-card shadow-foreground/5 overflow-hidden rounded-xl border shadow-xl"
    >
      <div className="border-border flex h-11 items-center justify-between border-b px-4">
        <div className="flex gap-1.5">
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
          <span className="bg-muted-foreground/30 size-2 rounded-full" />
        </div>
        <span className="text-muted-foreground font-mono text-[0.65rem]">
          rill-starter / workspace
        </span>
      </div>
      <div className="p-5 max-sm:p-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-muted-foreground mb-1 text-[0.65rem]">Project structure</p>
            <h2 className="text-sm font-semibold tracking-tight">
              Everything has a place.
            </h2>
          </div>
          <Badge
            className="shrink-0 gap-1.5 border-0 bg-emerald-50 text-[0.65rem] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
            variant="secondary"
          >
            <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Ready to build
          </Badge>
        </div>
        <div className="grid grid-cols-[minmax(7.5rem,0.8fr)_minmax(0,1.2fr)] gap-4 max-sm:grid-cols-1">
          <div className="text-muted-foreground font-mono text-[0.65rem] leading-8 max-sm:hidden">
            <div className="text-primary font-semibold">⌄ apps/</div>
            <div className="pl-4">⌄ web/</div>
            <div className="pl-8">src/</div>
            <div className="pl-8">routes/</div>
            <div className="text-primary font-semibold">⌄ packages/</div>
            <div className="pl-4">⌄ ui/</div>
            <div className="pl-8">components/</div>
            <div className="bg-accent text-accent-foreground rounded-sm pl-8">
              button.tsx
            </div>
            <div>AGENTS.md</div>
            <div>turbo.json</div>
          </div>
          <div className="border-terminal-border bg-terminal text-terminal-foreground min-w-0 rounded-lg border px-3.5 py-3 font-mono text-[0.65rem] leading-7">
            <div className="border-terminal-border text-terminal-muted flex justify-between border-b pb-2">
              <span>Terminal</span>
              <span className="text-terminal-accent">local</span>
            </div>
            <div className="grid gap-1.5 py-3">
              <p className="truncate">
                <span className="text-terminal-accent">$</span> bun install
              </p>
              <p className="truncate">
                <span className="text-terminal-accent">$</span> bun run dev
              </p>
              <p className="truncate">
                <span className="text-terminal-accent">$</span> bun run verify
              </p>
            </div>
            <div className="border-terminal-border text-terminal-accent flex items-center gap-2 border-t pt-2">
              <Check className="size-3" /> Workspace ready
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Turborepo", "TanStack Start", "Base UI", "Oxc"].map((item) => (
            <span
              className="border-border text-muted-foreground rounded border px-2 py-1 text-[0.6rem]"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto w-full max-w-[73rem] px-6 max-sm:px-4">
        <a
          className="bg-foreground text-background sr-only z-50 rounded-md px-4 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          href="#main-content"
        >
          Skip to content
        </a>
        <header className="border-border flex min-h-[5.125rem] items-center justify-between border-b max-sm:min-h-[4.25rem]">
          <a
            className="inline-flex items-center gap-2.5 text-base font-bold tracking-[-0.055em]"
            href="#top"
          >
            <span className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-lg text-lg font-bold tracking-[-0.08em]">
              r
            </span>
            <span>rill</span>
          </a>
          <nav
            aria-label="Main navigation"
            className="text-muted-foreground hidden items-center gap-8 text-xs font-medium md:flex"
          >
            <a className="hover:text-primary transition-colors" href="#approach">
              Approach
            </a>
            <a className="hover:text-primary transition-colors" href="#stack">
              Technology
            </a>
            <a className="hover:text-primary transition-colors" href="#quick-start">
              Get started
            </a>
          </nav>
          <a
            className="border-border bg-card hover:text-primary inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors"
            href="https://github.com/hughzadora/rill-starter"
            rel="noreferrer"
            target="_blank"
          >
            GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </header>

        <main id="main-content">
          <section
            aria-labelledby="hero-title"
            className="grid grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] items-center gap-[4.5rem] py-[5.4rem] max-lg:grid-cols-1 max-lg:gap-12 max-lg:py-[4.5rem] max-sm:gap-9 max-sm:py-14"
            id="top"
          >
            <motion.div
              animate={{ y: 0 }}
              className="max-w-[42rem]"
              initial={{ y: 12 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <Badge
                className="h-7 gap-2 border-blue-200 bg-blue-50 px-2.5 text-[0.7rem] font-semibold text-blue-800 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200"
                variant="outline"
              >
                <span className="size-1.5 rounded-full bg-emerald-600" />
                An upstream-first starting point
              </Badge>
              <h1
                className="mt-5 max-w-[37rem] text-[clamp(3.2rem,5.35vw,4.35rem)] leading-[1.035] font-semibold tracking-[-0.072em] text-balance max-sm:text-[clamp(2.9rem,11vw,4rem)]"
                id="hero-title"
              >
                Start with what already works.
              </h1>
              <p className="text-muted-foreground mt-5 max-w-[31rem] text-base leading-[1.72] max-sm:text-[0.92rem]">
                A considered foundation for building software that lasts. Proven tools, a
                coherent design system, and engineering practices that help you focus on
                the product.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold shadow-sm transition-all motion-safe:hover:-translate-y-px motion-reduce:transition-none"
                  href="#stack"
                >
                  Explore the Rill Starter <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  className="border-border bg-card hover:border-primary/30 hover:bg-accent inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors"
                  href="https://github.com/hughzadora/rill-framework"
                  rel="noreferrer"
                  target="_blank"
                >
                  Explore Rill Framework <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              <ul
                aria-label="Rill Starter principles"
                className="text-muted-foreground mt-8 flex flex-wrap gap-x-5 gap-y-3 p-0 text-[0.68rem] max-sm:gap-x-3"
              >
                {["Upstream first", "Built to be changed", "No platform lock-in"].map(
                  (item) => (
                    <li className="inline-flex items-center gap-1.5" key={item}>
                      <span className="grid size-4 place-items-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                        <Check className="size-2.5 stroke-[2.8]" />
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </motion.div>
            <motion.div
              animate={{ y: 0 }}
              className="min-w-0"
              initial={{ y: 16 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            >
              <WorkspacePreview />
            </motion.div>
          </section>

          <section
            aria-labelledby="approach-title"
            className="border-border border-t py-14 max-sm:py-11"
            id="approach"
          >
            <div className="mb-7 flex items-end justify-between gap-12 max-md:block">
              <h2
                className="max-w-[38rem] text-[clamp(1.7rem,3vw,2.15rem)] leading-[1.14] font-semibold tracking-[-0.055em] text-balance"
                id="approach-title"
              >
                Strong foundations.
                <br />
                Room to make it yours.
              </h2>
              <p className="text-muted-foreground mt-3 max-w-[25rem] text-[0.82rem] leading-[1.7]">
                Start with a coherent system, not a pile of preferences. Keep the parts
                that help. Change everything that belongs to your product.
              </p>
            </div>
            <div className="border-border grid grid-cols-3 border-y max-md:grid-cols-1">
              {principles.map(({ icon: Icon, title, description }, index) => (
                <article
                  className={`py-6 ${index > 0 ? "border-border border-l pl-7 max-md:border-t max-md:border-l-0 max-md:pl-0" : "pr-7"} max-md:py-5`}
                  key={title}
                >
                  <span className="bg-accent text-primary grid size-9 place-items-center rounded-lg">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold tracking-tight">{title}</h3>
                  <p className="text-muted-foreground mt-2 max-w-[19rem] text-xs leading-[1.7]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="stack-title"
            className="border-border border-t py-14 max-sm:py-11"
            id="stack"
          >
            <div className="mb-7 flex items-end justify-between gap-12 max-md:block">
              <h2
                className="max-w-[38rem] text-[clamp(1.7rem,3vw,2.15rem)] leading-[1.14] font-semibold tracking-[-0.055em] text-balance"
                id="stack-title"
              >
                A deliberate technology stack.
              </h2>
              <p className="text-muted-foreground mt-3 max-w-[25rem] text-[0.82rem] leading-[1.7]">
                A compatible default for a complete web application. Add backend and cloud
                capabilities only when the product has a real need.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
              {technologyGroups.map((group) => (
                <article
                  className="border-border bg-card min-w-0 rounded-xl border p-5"
                  key={group.title}
                >
                  <div className="flex items-center gap-2">
                    <Layers3 className="text-primary size-4" />
                    <h3 className="text-sm font-semibold">{group.title}</h3>
                  </div>
                  <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                    {group.description}
                  </p>
                  <ul
                    aria-label={`${group.title} technologies`}
                    className="mt-4 flex flex-wrap gap-1.5 p-0"
                  >
                    {group.technologies.map((technology) => (
                      <li
                        className="bg-muted text-secondary-foreground rounded-md px-2 py-1 text-[0.68rem]"
                        key={technology}
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="border-border mt-4 flex items-start gap-5 border-t pt-4 max-sm:flex-col max-sm:gap-3">
              <span className="text-muted-foreground shrink-0 pt-1 text-[0.7rem] font-semibold">
                Optional, when needed
              </span>
              <ul
                aria-label="Optional technologies"
                className="flex flex-wrap gap-1.5 p-0"
              >
                {optionalTechnologies.map((technology) => (
                  <li
                    className="border-border text-muted-foreground rounded-md border px-2 py-1 text-[0.66rem]"
                    key={technology}
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            aria-labelledby="quick-start-title"
            className="border-border grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-12 border-t py-14 max-lg:grid-cols-1 max-lg:gap-7 max-sm:py-11"
            id="quick-start"
          >
            <div>
              <Badge className="mb-4" variant="outline">
                A local-first workflow
              </Badge>
              <h2
                className="max-w-[25rem] text-[clamp(1.7rem,3vw,2.15rem)] leading-[1.14] font-semibold tracking-[-0.055em] text-balance"
                id="quick-start-title"
              >
                Keep the feedback loop close.
              </h2>
              <p className="text-muted-foreground mt-3 max-w-[25rem] text-[0.82rem] leading-[1.7]">
                Explore with the agent. Verify with the tools. Run the work on your
                machine before asking hosted CI to confirm it.
              </p>
            </div>
            <QuickStart />
          </section>
        </main>

        <footer className="border-border text-muted-foreground flex min-h-20 items-center justify-between gap-4 border-t text-[0.7rem] max-sm:flex-wrap max-sm:py-5">
          <a
            className="text-foreground inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.05em]"
            href="#top"
          >
            <span className="bg-primary text-primary-foreground grid size-7 place-items-center rounded-md text-base font-bold">
              r
            </span>
            rill
          </a>
          <p className="max-sm:order-1 max-sm:w-full">Project code is MIT licensed.</p>
          <div className="flex items-center gap-4">
            <a
              className="hover:text-primary transition-colors"
              href="/licenses/NOTICE.md"
            >
              Third-party notices
            </a>
            <a
              className="hover:text-primary inline-flex items-center gap-1 transition-colors"
              href="https://github.com/hughzadora/rill-starter"
              rel="noreferrer"
              target="_blank"
            >
              View source <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
