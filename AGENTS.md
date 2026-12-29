# docs

Source for `oz.computer`: a landing page at `/` and the Starlight docs for the
Oz developer preview. Audience: teams that use Oz in their room and build on
top of it.

## Run

- Node 26, pnpm 11. `pnpm install`, then `pnpm dev`.
- Before a PR: `pnpm check`, `pnpm build`, `pnpm check:links`. CI runs the
  same as the `check` job.
- Do not send test signups through the waitlist form. Fake `fetch` in the
  browser to check its states.

## Publish

Cloudflare Pages (project `oz-docs`) builds every push. A PR gets a preview
URL. A merge to `main` publishes to oz.computer.

## Layout

- `src/pages/index.astro` and `src/styles/landing.css`: the landing. Plain CSS,
  always on Ink.
- `src/content/docs/`: docs pages. `overview.mdx` is the way in.
  `src/styles/starlight.css` maps Starlight onto the brand tokens.
- `src/data/status.ts`: what is shipped, in progress or planned. Update it, and
  the date on `status.mdx`, when a piece ships.
- `src/pages/problems/[code].astro` and `src/data/problems.ts`: one page per
  `/v1` problem code, mirrored from `sdk-effect`. API errors link to these
  URLs, so they must not move.
- `openapi/device.json`: the `/v1` device spec, rendered under `/api/` by
  `starlight-openapi`. A bot updates it from `sdk-effect` releases. Do not edit
  it by hand.

## Styling

Follows the Quiet volume of the Oz brand book.

- `src/styles/tokens.css` holds the tokens and fonts. Use the token names, not
  hex. `src/oz-code-theme.ts` repeats the values because Shiki needs plain hex.
- Ink and Lavender carry the page. In light mode the page is white with Lavender
  boxes. Color has a job: violet is Oz or the one
  main action, teal is done, amber is still open. No pattern, shadows or
  decorative color.
- Dark is the default for a first visit. The theme picker still offers Light
  and Auto. Header, sidebar and code stay on Ink in light mode too.
- Bricolage Grotesque only for headlines on the landing, Gabarito for all other
  text, JetBrains Mono for code, addresses and numbers.
- One brand line per page (landing only). Never draw it like a sound wave.
- `src/assets/logo.svg` and `public/favicon.svg` are the original files from the
  brand book. Do not redraw or recolor them.
- A button on Violet has a white label. Text on Amber, Teal and Pink is Ink.

## Rules

- Document what hosted runtimes run today, not what is merged or planned. Mark
  anything else Planned or In progress, and do not write commands or output for
  software nobody can install yet.
- Code samples must compile against the published packages. Example dates must
  be in the past: the API refuses a start more than a day ahead.
- Synthetic people only in examples. No real names, transcripts or tokens.
- No internal issue numbers or private repo paths on public pages.
- Plain writing. No em dashes, no emojis.
- Commits need a DCO sign-off (`git commit -s`).
