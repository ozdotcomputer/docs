import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import starlightOpenAPI, { createOpenAPISidebarGroup } from "starlight-openapi";
import { ozCodeTheme } from "./src/oz-code-theme.ts";

const openAPIGroup = createOpenAPISidebarGroup();

export default defineConfig({
  site: "https://oz.computer",
  redirects: { "/problems": "/reference/errors/", "/pi-mic": "/templates/pi-mic/" },
  integrations: [
    starlight({
      title: "oz.computer",
      description: "Oz turns what your startup decides out loud into context your agents can query. Open SDKs, a documented API and MCP.",
      logo: { src: "./src/assets/logo.svg", alt: "Oz", replacesTitle: false },
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/ozdotcomputer" }],
      editLink: { baseUrl: "https://github.com/ozdotcomputer/docs/edit/main/" },
      plugins: [
        // Fails the build on a broken internal link or anchor in a docs page. It cannot see
        // the landing or the custom /problems/ pages, so scripts/check-links.mjs covers those after the build.
        starlightLinksValidator({ exclude: ["/problems/*", "/api/", "/#access"] }),
        // Renders openapi/device.json, the published /v1 spec, under /api/.
        starlightOpenAPI([
          {
            base: "api",
            schema: "./openapi/device.json",
            sidebar: { label: "OpenAPI spec", group: openAPIGroup, operations: { badges: true, labels: "path" } },
          },
        ]),
      ],
      customCss: ["./src/styles/starlight.css"],
      // The brand starts in dark mode. Runs before Starlight's own theme script and
      // leaves the picker alone: a stored choice, including Auto, always wins.
      head: [
        {
          tag: "script",
          content: `try { if (localStorage.getItem("starlight-theme") === null) localStorage.setItem("starlight-theme", "dark"); } catch {}`,
        },
      ],
      // Code is always on Ink, in both modes.
      expressiveCode: {
        themes: [ozCodeTheme],
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: "14px",
          codeFontFamily: "var(--oz-mono)",
          codeLineHeight: "1.6",
          codeBackground: "var(--oz-ink)",
          borderColor: "var(--oz-ink-line)",
          uiFontFamily: "var(--oz-text)",
          frames: {
            editorTabBarBackground: "var(--oz-ink)",
            editorActiveTabBackground: "var(--oz-ink)",
            editorActiveTabForeground: "var(--oz-lilac)",
            editorActiveTabIndicatorTopColor: "transparent",
            terminalTitlebarBackground: "var(--oz-ink)",
            terminalTitlebarBorderBottomColor: "var(--oz-ink-line)",
            terminalTitlebarForeground: "var(--oz-lilac)",
            terminalTitlebarDotsForeground: "var(--oz-lilac)",
            frameBoxShadowCssValue: "none",
          },
        },
      },
      sidebar: [
        {
          label: "Start",
          items: [
            { label: "How it fits together", slug: "overview" },
            { label: "Quickstart: no hardware", slug: "quickstart/no-hardware" },
            { label: "Quickstart with a Pi", slug: "quickstart/pi" },
            { label: "Developer section", slug: "developer-section" },
            { label: "Preview status", slug: "status" },
          ],
        },
        {
          label: "Concepts",
          items: [
            { label: "How Oz works", slug: "concepts" },
            { label: "Audio and transcripts", slug: "concepts/audio" },
            { label: "Turns", slug: "concepts/turns" },
            { label: "Scenes and days", slug: "concepts/scenes" },
            { label: "People", slug: "concepts/people" },
            { label: "Lists, notes and routines", slug: "concepts/what-oz-makes" },
          ],
        },
        {
          label: "Using agents with Oz",
          items: [
            { label: "What you can do", slug: "agents" },
            { label: "Claude", slug: "agents/claude" },
            { label: "Claude Code", slug: "agents/claude-code" },
            { label: "ChatGPT", slug: "agents/chatgpt" },
            { label: "Cursor", slug: "agents/cursor" },
            { label: "Grok", slug: "agents/grok" },
            { label: "Muse", slug: "agents/muse" },
            { label: "Other agents", slug: "agents/other" },
            { label: "Your own agent", slug: "agents/own-agent" },
            { label: "MCP reference", slug: "mcp" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Device tokens", slug: "guides/device-tokens" },
            { label: "Send audio", slug: "guides/send-audio" },
            { label: "Bring your own transcription", slug: "guides/own-transcription" },
            { label: "Retries and duplicates", slug: "guides/retries" },
          ],
        },
        {
          label: "API reference",
          items: [
            { label: "Overview", slug: "wire" },
            { label: "POST /v1/audio", slug: "reference/audio" },
            { label: "POST /v1/transcripts", slug: "reference/transcripts" },
            { label: "PUT /v1/device/heartbeat", slug: "reference/heartbeat" },
            { label: "GET /v1/device/config", slug: "reference/config" },
            { label: "Errors", slug: "reference/errors" },
            { label: "Versioning and 426", slug: "reference/versioning" },
          ],
        },
        {
          label: "SDKs",
          items: [
            { label: "sdk-ts", slug: "sdks/sdk-ts" },
            { label: "sdk-go", slug: "sdks/sdk-go" },
            { label: "sdk-effect", slug: "sdks/sdk-effect" },
          ],
        },
        {
          label: "Edge device templates",
          items: [
            { label: "Overview", slug: "templates" },
            { label: "pi-mic", slug: "templates/pi-mic" },
          ],
        },
        {
          label: "Policies",
          items: [
            { label: "What we collect", slug: "what-we-collect" },
            { label: "Data policy", slug: "data-policy" },
            { label: "Support and updates", slug: "support" },
            { label: "Licenses and contributing", slug: "licenses" },
          ],
        },
      ],
    }),
  ],
});
