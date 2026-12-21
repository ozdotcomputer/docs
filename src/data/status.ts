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

/** State of each preview piece as of 2026-12-19. One list feeds the status page. */
export const pieces: readonly Piece[] = [
  { name: "/v1 device routes and problem+json errors", href: "/wire/", state: "shipped", note: "Bearer device credential, snake_case bodies, RFC 9457 errors." },
  { name: "POST /v1/audio: Ogg Opus, Ogg Vorbis, WAV, MP3", href: "/reference/audio/", state: "shipped", note: "Multipart upload, 14,000,000 byte cap." },
  { name: "PUT /v1/device/heartbeat, GET /v1/device/config", href: "/reference/heartbeat/", state: "shipped", note: "Live. A device-neutral heartbeat body is proposed." },
  { name: "MCP server oz with a read scope", href: "/mcp/", state: "shipped", note: "14 read-only tools behind gateway OAuth." },
  { name: "@ozdotcomputer/sdk-effect 0.0.0", href: "/sdks/sdk-effect/", state: "shipped", note: "Problem types and deprecation headers only." },
  { name: "POST /v1/transcripts with typed turns", href: "/reference/transcripts/", state: "building", note: "Replaces the loose transcript body." },
  { name: "sdk-effect 1.0.0 and openapi/v1.json", href: "/sdks/sdk-effect/", state: "building", note: "Spec, fixtures and release assets." },
  { name: "sdk-go", href: "/sdks/sdk-go/", state: "planned", note: "Generated from the spec. oz-pi moves onto it." },
  { name: "sdk-ts", href: "/sdks/sdk-ts/", state: "planned", note: "Zero-dependency client generated from the spec." },
  { name: "pi-mic template", href: "/templates/pi-mic/", state: "planned", note: "Capture, gate, Ogg Opus, offline queue." },
  { name: "Device tokens (ozd_...) owned by your runtime", href: "/guides/device-tokens/", state: "planned", note: "Shown once, revocable, no Ops step." },
  { name: "Developer section in the app", href: "/developer-section/", state: "planned", note: "Devices, MCP connection, usage, client versions." },
  { name: "Client versions and the 426 cutoff", href: "/reference/versioning/", state: "planned", note: "User-Agent with a version required; 426 only after an announced cutoff." },
  { name: "Builder runtimes from the waitlist", href: "/overview/", state: "planned", note: "One hosted runtime per builder." },
];
