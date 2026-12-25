# docs

Source for <https://oz.computer>: the landing page and the Oz developer docs
(quickstarts, concepts, the `/v1` device API and the MCP). Built with
[Astro Starlight](https://starlight.astro.build).

## Run locally

Node 26 and pnpm 11:

```sh
pnpm install
pnpm dev           # http://localhost:4321
pnpm check         # astro check
pnpm build         # static site in dist/, fails on broken internal links
pnpm check:links   # every internal link in dist/ resolves
```

## Layout

- `src/content/docs/`: the docs pages.
- `src/pages/`: the landing page, and one page per `/v1` problem code.
- `openapi/device.json`: the `/v1` device spec, rendered under `/api/`. It is
  copied from the published spec, not edited by hand.

## Publish

Cloudflare Pages builds every push. A pull request gets a preview URL. A merge
to `main` publishes to oz.computer.

## What we collect

The canonical page is [What we collect](src/content/docs/what-we-collect.md),
served at <https://oz.computer/what-we-collect/>.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Commits need a DCO sign-off. Security
reports go through [SECURITY.md](SECURITY.md), not public issues.

## License

Prose: CC BY 4.0 ([LICENSE](LICENSE)). Code snippets and site source:
Apache 2.0 ([LICENSE-CODE](LICENSE-CODE)). See [NOTICE](NOTICE).
