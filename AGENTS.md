# docs

Source for `docs.oz.computer`: the Starlight docs for the Open Oz developer
preview. The `oz.computer` landing is not in this repo. Audience: teams that
use Oz in their room and build on top of it.

## Run

- Node 26, pnpm 11. `pnpm install`, then `pnpm dev`.
- Before a PR: `pnpm check`, `pnpm build`, `pnpm check:links`. CI runs the
  same as the `check` job.

## Layout

- `src/content/docs/`: docs pages. `index.mdx` is the site root.
  `src/styles/starlight.css` maps Starlight onto the oz.computer palette.
- `src/pages/problems/[code].astro` and `src/data/problems.ts`: one page per
  `/v1` problem code, mirrored from `sdk-effect`.
- `openapi/device.json`: the `/v1` device spec, rendered under `/api/` by
  `starlight-openapi`. Do not edit it by hand.

## Rules

- Do not claim more than the preview ships: the ingest wire, a read-only MCP,
  the SDKs and `pi-mic`. Mark anything else Planned or In progress.
- Synthetic people only in examples. No real names, transcripts or tokens.
- No internal issue numbers or private repo paths on public pages.
- Plain writing. No em dashes, no emojis.
- Commits need a DCO sign-off (`git commit -s`).
