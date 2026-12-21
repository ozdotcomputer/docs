/**
 * The `/v1` problem catalog, mirrored from `packages/sdk-effect/src/problems.ts`
 * in the monorepo. Each problem's `type` is `https://oz.computer/problems/<code>`,
 * and this site serves one page per code at that URL.
 */
export interface Problem {
  readonly code: string;
  readonly status: number;
  readonly title: string;
  /** Extra members beyond type, title, status, detail and code. */
  readonly extra: readonly { readonly name: string; readonly about: string }[];
  readonly when: string;
  readonly fix: string;
  readonly retry: "no" | "yes" | "after";
}

export const problems: readonly Problem[] = [
  {
    code: "invalid_request",
    status: 400,
    title: "The request is not valid.",
    extra: [{ name: "errors[].path", about: "Path to each field that failed to decode, for example [\"turns\", 0, \"end_ms\"]. Values are never echoed back." }],
    when: "A body, part or header failed validation, the `User-Agent` does not start with `name/version`, or the runtime rejected the input.",
    fix: "Read `errors[].path`, fix the field and send again. Retrying the same request will fail the same way.",
    retry: "no",
  },
  {
    code: "unauthorized",
    status: 401,
    title: "Credentials are missing or not valid.",
    extra: [],
    when: "No `Authorization: Bearer` header, an unknown token, or a revoked token.",
    fix: "Check the token and the runtime URL. A token only works on the runtime that minted it. If the device was revoked, add it again and paste the new token.",
    retry: "no",
  },
  {
    code: "forbidden",
    status: 403,
    title: "This credential is not allowed to do that.",
    extra: [],
    when: "The token is valid but may not do this on this runtime, for example while the runtime is paused.",
    fix: "Check the device in the developer section. Do not retry in a loop.",
    retry: "no",
  },
  {
    code: "not_found",
    status: 404,
    title: "The resource was not found.",
    extra: [],
    when: "The path does not exist on this runtime, or the record belongs to another runtime.",
    fix: "Check the path and the API version prefix.",
    retry: "no",
  },
  {
    code: "conflict",
    status: 409,
    title: "The request conflicts with an earlier one.",
    extra: [],
    when: "A transcript chunk with the same `capture_start` and `stream` is already stored with a different body.",
    fix: "Nothing was stored. Corrections are not supported in v1. If this was a retry, your queue rebuilt the body: resend the exact body you sent first.",
    retry: "no",
  },
  {
    code: "payload_too_large",
    status: 413,
    title: "The request body is too large.",
    extra: [],
    when: "An audio part over 14,000,000 bytes, or a body over the route's limit.",
    fix: "Send shorter chunks. 16 kHz mono Ogg Opus at 32 kbit/s is about 4 KB a second.",
    retry: "no",
  },
  {
    code: "unsupported_media_type",
    status: 415,
    title: "The media type is not supported.",
    extra: [],
    when: "The audio part's type is not one of `audio/opus`, `audio/ogg`, `audio/wav`, `audio/mpeg`, or the bytes do not match the declared type.",
    fix: "Send Ogg Opus, Ogg Vorbis, WAV PCM16 mono or MP3. Raw PCM needs a 44-byte WAV header.",
    retry: "no",
  },
  {
    code: "upgrade_required",
    status: 426,
    title: "This client version is no longer accepted.",
    extra: [{ name: "minimum_version", about: "The oldest client version the runtime still accepts, for example \"1.4.2\"." }],
    when: "Your client's `User-Agent` names a version past an announced security cutoff, or names that client with no readable version. Nothing is rejected without an announced date.",
    fix: "Update to `minimum_version` or later. The developer section warned about this before the date.",
    retry: "no",
  },
  {
    code: "rate_limited",
    status: 429,
    title: "Too many requests.",
    extra: [{ name: "retry_after", about: "Seconds to wait. Also sent as the `Retry-After` header." }],
    when: "The device sent faster than the runtime accepts.",
    fix: "Wait `retry_after` seconds, then send again with the same chunk identity.",
    retry: "after",
  },
  {
    code: "internal",
    status: 500,
    title: "The runtime hit an unexpected error.",
    extra: [],
    when: "Something failed on our side. `detail` is never set on this problem.",
    fix: "Retry with backoff and the same chunk identity. A retry is safe: the runtime dedupes.",
    retry: "yes",
  },
  {
    code: "bad_gateway",
    status: 502,
    title: "An upstream service failed.",
    extra: [],
    when: "A service the runtime depends on answered badly.",
    fix: "Retry with backoff and the same chunk identity.",
    retry: "yes",
  },
  {
    code: "unavailable",
    status: 503,
    title: "The service is unavailable right now.",
    extra: [{ name: "retry_after", about: "Seconds to wait. Also sent as the `Retry-After` header." }],
    when: "The runtime is starting, deploying or briefly overloaded.",
    fix: "Keep the chunk in your queue and retry after `retry_after` seconds.",
    retry: "after",
  },
];

export const retryLabel: Record<Problem["retry"], string> = {
  no: "No. Fix the request first.",
  yes: "Yes, with backoff.",
  after: "Yes, after Retry-After.",
};
