---
title: Data policy
description: What a hosted Oz runtime stores, where it lives, how long audio is kept, who else handles it, and how to reach us.
---

New to Oz? Read the [short version](https://ozishome.com/privacy) first.

This page covers hosted Oz runtimes: the runtime a group or builder is given, and the devices and SDK clients that send to it. For what the open source code itself sends, see [What we collect](/what-we-collect/).

Hosted runtimes are run by Oz is Home, Inc., 914 NE 2nd Ave, Delray Beach, FL 33444, USA. This policy took effect on 2026-12-21 and was last updated on 2026-12-30.

## Your runtime

Each group or builder gets its own runtime: one service and one database. Every record a runtime stores carries that runtime's identity, and every read checks it before anything is shown. No other runtime can read your data. That does not mean nobody else can; the sections below say who else handles it.

## What a runtime stores

| What | Where | How long |
| --- | --- | --- |
| Audio chunks your devices upload (`POST /v1/audio`) | The runtime's object store | Deleted 180 days after upload. If audio backup is turned on for the runtime, a second copy is kept with no end date |
| Transcripts (listening turns) from your audio, and turns you send yourself (`POST /v1/transcripts`) | The runtime's Postgres database | Kept for as long as the group uses Oz. Deleting old audio never deletes transcripts |
| Transcripts of meetings a member attended, copied when that member connects Granola | The runtime's Postgres database | Kept for as long as the group uses Oz, also after a disconnect. Everyone in the group can see them |
| Voice clips used to confirm who is speaking | The runtime's object store | Deleted once the group answers that voice's question, once Oz adds the sample to a voice profile, or 180 days after the sample, whichever comes first. A voice sample Oz cannot match to a named person is deleted 7 days after it was taken, clip included. The voice profile built from them has its own end date, under [Voice profiles](#voice-profiles) |
| Everything else you see in Oz: lists, notes, routines, people, calendar, chat, and the files that go with them (notes and saved artifacts, chat attachments, project files, profile photos) | The runtime's Postgres database and object store | Kept for as long as the group uses Oz |

A transcript may point at the audio chunk it came from. Once that audio is deleted, the transcript stays and the link to the audio no longer resolves.

Records in the runtime database, including transcripts and listening turns, are kept for as long as the group uses Oz, and so are the files that belong to them. Nothing deletes them automatically. Only audio chunks, voice clips, voice samples and voice profiles expire on their own, as listed above and under [Voice profiles](#voice-profiles).

### Training

Oz trains no models on your audio. It does build voice profiles to tell the people in a group apart. What providers may do with the content they receive is set by their own terms, under [Transcription and other processors](#transcription-and-other-processors).

## What devices and SDKs send

- The SDKs (`sdk-ts`, `sdk-go`) and the `pi-mic` template send only what you configure, to the runtime you configure: audio chunks, transcript turns, device heartbeats and config reads, with the device token you give them.
- Each client names itself and its version in a `User-Agent` header. That header carries no content.
- Clients send no telemetry, no analytics and nothing to third parties.

### The Oz edge device

The Oz edge device (a Raspberry Pi with a mic array) records audio in short chunks and posts them to its runtime. It does not transcribe on the device, and it never sends audio anywhere but its runtime. While the runtime is unreachable it keeps chunks on its SD card and sends them later.

Chunks on the device are not encrypted. Once a chunk is uploaded or held back, the device deletes it after 48 hours. Chunks that have not been sent yet stay until they are sent.

## Transcription and other processors

Transcription runs on the runtime, through a provider the runtime is set to use. These services receive your content to do their part of the work:

| Service | What it receives | Why |
| --- | --- | --- |
| Google Gemini (Vertex AI on hosted runtimes) | Uploaded audio chunks, to check for speech and, when Gemini is the transcription provider, to transcribe them with your roster names and recent transcript as context. It gets no audio chunks when the runtime uses AssemblyAI | Transcription |
| AssemblyAI, Cohere | Audio chunks and roster names, only when chosen as a runtime's transcription provider. Builder runtimes use AssemblyAI by default | Transcription |
| Deepgram | Audio sent to the live streaming endpoint, and roster names, only when live streaming is turned on for a runtime | Draft lines while someone is talking |
| Anthropic | Prompts that carry transcripts, people, lists, calendar and results from tools you connect | Chat and the background work that writes notes and titles |
| OpenRouter, and the model host it picks | The same prompts as Anthropic, only when chosen for a runtime. Calls go only to hosts that keep nothing | Chat and background work |
| Neon AI Gateway | Transcript text and other text the runtime indexes | Search |
| Resend | Sign-in codes, invites, and routine outputs sent by email | Email |
| Better Stack | Logs and traces, built to leave out message text, transcript text and audio | Monitoring |
| Cloudflare, Fly.io, Neon, and DigitalOcean for preview runtimes | All traffic and stored data, as infrastructure | Hosting |
| Services a member connects, such as Todoist, Notion or Granola | The queries Oz sends to them and their results | Integrations a member turns on |

Each of these handles your data under its own API terms. OpenRouter calls are limited to hosts that keep nothing, and Deepgram calls opt out of its model improvement program. We have not set a retention or no-training option with the others, so their default terms apply.

## Telemetry

Hosted runtimes send logs, traces and metrics to our monitoring: request counts, latency, errors, cost and client versions. These are built to leave out transcript text, message text and audio.

## Who at Oz can read your data

Oz staff look at a group's data only in an emergency. When that happens, the group's users are told.

Staff with access to our database, hosting, secrets or monitoring accounts can technically read any runtime's data. Content is stored as plain text at the application level, except tokens for services you connect.

When staff open a group's data through our operations tool, they must give a reason. The access is recorded and every member gets an email with that reason. Access straight to the database, hosting or devices is not recorded automatically. Staff must report it, and the group then gets the same email.

## Deleting and exporting your data

There is no self-serve export or delete-all yet. To ask for an export (a backup of your data) or for deletion of your data, write to [support@ozishome.com](mailto:support@ozishome.com). We will do it.

When a runtime is shut down, we keep its data for 90 days to meet legal obligations, then delete it. If you ask for an export or deletion during that time, we still do it.

## Legal basis and your rights

### Why we process your data

| What we do | Legal basis |
| --- | --- |
| Store and transcribe audio, keep transcripts, lists, notes and everything else in your runtime | Contract. This is the service the group or builder signed up for |
| Build voice profiles to tell the people in a group apart | Members are told when they join. Visitors are not asked, so the group must tell them Oz is listening. Anyone can ask us to delete their profile |
| Logs, traces and metrics for security, reliability and cost | Legitimate interest in running a safe, working service. These leave out transcript text, message text and audio |
| Keep data after a runtime shuts down | Legal obligation |

The developer preview works the same way. A builder who points devices at a runtime is responsible for telling the people in range that Oz is listening, and for getting any consent the law requires where they record. Some states, including Florida and California, require consent from everyone in a private conversation before it is recorded.

### Your rights

Everyone who uses a hosted runtime has these rights, wherever they live.

- Get a copy of your data.
- Correct data that is wrong.
- Delete your data.
- Have your voice profile deleted.
- Object to how we use your data.

Write to [support@ozishome.com](mailto:support@ozishome.com). We answer within 30 days. We do not sell your data or share it for advertising.

If you live in the EU, EEA or UK (GDPR), Brazil (LGPD), or a US state with a consumer privacy law such as California (CCPA), these rights also come from that law, and you can complain to your local data protection authority. Hosted runtimes run in the United States, so data from outside the US is processed there.

### Voice profiles

A voice profile is deleted when the person asks, or 1 year after that voice was last heard, whichever comes first.

Oz builds profiles for everyone it hears often enough, visitors included. Oz can build a new profile after a deletion if it keeps hearing that voice.

Oz keeps short voice samples to learn who is who. A voice sample Oz cannot match to a named person is deleted 7 days after it was taken, with its clip. If the group names that voice later, samples older than 7 days may already be gone. Transcripts of what was said stay.

### After a runtime shuts down

We keep a shut-down runtime's data, voice profiles included, for 90 days. Then we delete it by hand. Billing records, if any, are kept as long as tax law requires.

## Contact

Write to [support@ozishome.com](mailto:support@ozishome.com) about this policy and data requests.

If this page changes, the update shows in the page history of the [docs repository](https://github.com/ozdotcomputer).
