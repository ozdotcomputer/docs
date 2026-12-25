export type PieceState = "shipped" | "building" | "planned";

export const stateLabel: Record<PieceState, string> = {
  shipped: "Shipped",
  building: "In progress",
  planned: "Planned",
};

export interface Piece {
  readonly name: string;
  readonly href: string;
  readonly state: PieceState;
  readonly note: string;
}

/** State of each preview piece as of 2026-12-25. One list feeds the status page. */
export const pieces: readonly Piece[] = [
  { name: "POST /v1/audio: Ogg Opus, Ogg Vorbis, WAV, MP3", href: "/reference/audio/", state: "shipped", note: "Multipart upload, 14,000,000 byte cap." },
  { name: "POST /v1/transcripts with typed turns", href: "/reference/transcripts/", state: "shipped", note: "1 to 500 turns a chunk. Safe to retry." },
  { name: "PUT /v1/device/heartbeat, GET /v1/device/config", href: "/reference/heartbeat/", state: "shipped", note: "A device-neutral heartbeat body is still being designed." },
  { name: "sdk-effect 1.1.0, OpenAPI spec and fixtures", href: "/sdks/sdk-effect/", state: "shipped", note: "On npm and as GitHub release assets." },
  { name: "sdk-ts 1.0.1", href: "/sdks/sdk-ts/", state: "shipped", note: "On npm. No dependencies." },
  { name: "sdk-go 1.0.0", href: "/sdks/sdk-go/", state: "shipped", note: "Standard library only." },
  { name: "Device tokens (ozd_...)", href: "/guides/device-tokens/", state: "shipped", note: "We create them for you until the developer section ships." },
  { name: "MCP server: 14 read tools", href: "/mcp/", state: "shipped", note: "OAuth sign-in through the gateway." },
  { name: "MCP: list changes, suggested fixes, open items, what's new", href: "/mcp/#coming-next", state: "building", note: "Built. Reaches hosted runtimes with the next release." },
  { name: "Builder runtimes from the waitlist", href: "/overview/", state: "building", note: "We set each one up by hand." },
  { name: "Developer section in the app", href: "/developer-section/", state: "planned", note: "Add devices and tokens yourself, see usage." },
  { name: "pi-mic template", href: "/templates/pi-mic/", state: "planned", note: "Capture, speech gate, Ogg Opus, offline queue." },
  { name: "Client versions and the 426 cutoff", href: "/reference/versioning/", state: "planned", note: "426 only after an announced cutoff." },
];
