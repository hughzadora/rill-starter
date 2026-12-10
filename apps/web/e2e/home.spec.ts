import { AxeBuilder } from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test("explains Rill Starter and supports the quick-start tabs", async ({ page }) => {
  await page.goto("/")

  await expect(
    page.getByRole("heading", { level: 1, name: "Start with what already works." }),
  ).toBeVisible()
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible()
  await expect(page.getByRole("link", { name: "rill" }).first()).toBeVisible()
  await expect(page.locator("footer")).toContainText("rill")
  await expect(page.locator("footer")).not.toContainText("foundation")
  await expect(page).toHaveTitle("Rill Starter — Start with what already works.")
  await expect(page.getByRole("textbox", { name: "Install command" })).toHaveValue(
    "bun install --frozen-lockfile",
  )

  await page.getByRole("tab", { name: "Install" }).focus()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("tab", { name: "Develop" })).toHaveAttribute(
    "aria-selected",
    "true",
  )
  await expect(page.getByRole("textbox", { name: "Develop command" })).toHaveValue(
    "bun run dev",
  )
  await page.getByRole("tab", { name: "Verify" }).click()
  await expect(page.getByRole("textbox", { name: "Verify command" })).toHaveValue(
    "bun run verify",
  )

  await page.keyboard.press("Tab")
  const tabPanel = page.getByRole("tabpanel", { name: "Verify" })
  await expect(tabPanel).toBeFocused()
  await expect(tabPanel).toHaveCSS("outline-style", "solid")

  await page.getByRole("link", { name: "Explore the Rill Starter" }).click()
  await expect(page).toHaveURL(/#stack$/u)
  await expect(
    page.getByRole("heading", { name: "A deliberate technology stack." }),
  ).toBeVisible()

  await page.getByRole("link", { name: "Third-party notices" }).click()
  await expect(page).toHaveURL(/\/licenses\/NOTICE\.md$/u)
  await expect(page.locator("body")).toContainText("@fontsource-variable/geist")
  await expect(page.locator("body")).toContainText("tailwindcss")
  await expect(page.locator("body")).toContainText("shadcn")
})

test("respects the reduced-motion system preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")

  const primaryLink = page.getByRole("link", { name: "Explore the Rill Starter" })
  await primaryLink.hover()
  await expect(primaryLink).toHaveCSS("transform", "none")
  await expect(primaryLink).toHaveCSS("transition-property", "none")
})

test("fits a narrow mobile viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }))

  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth)
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
})

test("has no automated WCAG 2.2 A/AA accessibility violations", async ({ page }) => {
  await page.goto("/")

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()

  expect(results.violations).toEqual([])

  const mobilePage = await page.context().newPage()
  await mobilePage.setViewportSize({ width: 390, height: 844 })
  await mobilePage.goto("/")
  const mobileResults = await new AxeBuilder({ page: mobilePage })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()

  expect(mobileResults.violations).toEqual([])
  await mobilePage.close()
})

test("copies commands and explains clipboard recovery when access is unavailable", async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")

  await page.getByRole("tab", { name: "Develop" }).click()
  await page.getByRole("button", { name: "Copy develop command" }).click()
  await expect(page.getByText("Command copied.")).toBeVisible()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("bun run dev")

  const unavailablePage = await page.context().newPage()
  await unavailablePage.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    })
  })
  await unavailablePage.goto("/")
  await unavailablePage.getByRole("button", { name: "Copy install command" }).click()
  await expect(
    unavailablePage.getByText(
      "Clipboard access is unavailable. Select the command to copy it.",
    ),
  ).toBeVisible()
  const installCommand = unavailablePage.getByRole("textbox", {
    name: "Install command",
  })
  await unavailablePage.keyboard.press("Shift+Tab")
  await expect(installCommand).toBeFocused()
  await expect(installCommand).toHaveJSProperty("selectionStart", 0)
  await expect(installCommand).toHaveJSProperty(
    "selectionEnd",
    "bun install --frozen-lockfile".length,
  )
  await unavailablePage.close()

  const deniedPage = await page.context().newPage()
  await deniedPage.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {
          throw new DOMException("Permission denied", "NotAllowedError")
        },
      },
    })
  })
  await deniedPage.goto("/")
  await deniedPage.getByRole("button", { name: "Copy install command" }).click()
  await expect(
    deniedPage.getByText(
      "Clipboard access is unavailable. Select the command to copy it.",
    ),
  ).toBeVisible()
  await deniedPage.close()
})
