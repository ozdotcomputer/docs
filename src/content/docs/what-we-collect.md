---
title: What we collect
description: What the SDKs and mic templates send, what they never send, and what happens on our side.
---

## What the code sends

Only what you configure, to the runtime you configure, plus a `User-Agent`. The `pi-mic` template sends audio only to the runtime you paired it with.

## What it never sends

No telemetry, no analytics, nothing to third parties.

## What happens on our side

The hosted runtime records server-side metrics only. Those metrics carry no transcript text and no audio. The [data policy](https://oz.computer/data-policy) covers the rest.
