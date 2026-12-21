# Contributing

Thanks for helping. PRs are welcome.

## What goes where

This repo is the docs site. Fixes to wording, examples and guides need no
issue. The `/v1` contract lives in
[`sdk-effect`](https://github.com/ozdotcomputer/sdk-effect): a change to an
endpoint, field or error starts as an issue there, and these pages follow once
it ships.

`openapi/device.json` is a copy of the published spec. Do not edit it by hand.
It is updated from `sdk-effect` releases.

## Writing

- Plain and specific. Say what happens.
- No em dashes and no emojis.
- Sentence-case headings.
- Examples use synthetic people and groups only. Never paste real transcripts,
  names or device tokens.
- Mark anything not shipped as Planned or In progress.

## Sign your commits (DCO)

Every commit needs a `Signed-off-by` line certifying the
[Developer Certificate of Origin](https://developercertificate.org/):

```sh
git commit -s
```

The DCO check blocks merges without it. There is no CLA.

## Licenses

Prose is CC BY 4.0 ([LICENSE](LICENSE)). Code snippets and site source are
Apache 2.0 ([LICENSE-CODE](LICENSE-CODE)). By contributing you agree your
change is offered under the same terms.

## Questions

Ask in the Discord for preview builders: https://discord.gg/BMjMadg2V2. GitHub
issues are for docs bugs and missing docs.

## Conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).
