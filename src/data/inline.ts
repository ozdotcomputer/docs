const escape = (s: string): string =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Escapes text and turns `backtick` spans into <code>. For short data strings only. */
export const inline = (s: string): string =>
  escape(s).replace(/`([^`]+)`/g, "<code>$1</code>");
