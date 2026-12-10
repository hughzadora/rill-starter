import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"

it("propagates vertical orientation to the tablist, tabs, and panel", () => {
  const markup = renderToStaticMarkup(
    createElement(
      Tabs,
      { defaultValue: "overview", orientation: "vertical" },
      createElement(
        TabsList,
        null,
        createElement(TabsTrigger, { value: "overview" }, "Overview"),
        createElement(TabsTrigger, { value: "settings" }, "Settings"),
      ),
      createElement(TabsContent, { value: "overview" }, "Overview panel"),
    ),
  )

  expect(markup).toMatch(/<div[^>]*data-orientation="vertical"[^>]*role="tablist"/u)
  expect(markup).toMatch(/<button[^>]*data-orientation="vertical"[^>]*role="tab"/u)
  expect(markup).toMatch(/<div[^>]*data-orientation="vertical"[^>]*role="tabpanel"/u)
  expect(markup).not.toContain('data-orientation="horizontal"')
})
