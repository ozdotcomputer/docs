// Code colors from the brand book: violet for the prompt and keywords, light violet
// for addresses and field names, amber for typed text. Commands stay Lavender. Shiki needs plain hex values, so
// these repeat src/styles/tokens.css.
const violetLight = "#eab4ff";
const violet = "#b451db";
const lavender = "#f5ebf9";
const lilac = "#cdc0d3";
const amber = "#ffb771";
const teal = "#2eb8bc";
const pink = "#f180a3";
const ink = "#150d18";

export const ozCodeTheme = {
  name: "oz-ink",
  type: "dark" as const,
  colors: { "editor.background": ink, "editor.foreground": lavender },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#a698ad" } },
    { scope: ["keyword", "storage", "keyword.operator.expression"], settings: { foreground: violet } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: lilac } },
    { scope: ["string", "punctuation.definition.string", "constant.other.symbol"], settings: { foreground: amber } },
    { scope: ["constant.numeric", "constant.language", "constant.other"], settings: { foreground: lavender } },
    { scope: ["entity.name.function", "entity.name.command", "support.function"], settings: { foreground: lavender } },
    {
      scope: ["string.unquoted", "entity.name.type", "entity.name.tag", "support.type.property-name", "punctuation.support.type.property-name", "variable.other.property", "markup.underline.link"],
      settings: { foreground: violetLight },
    },
    { scope: ["markup.inserted"], settings: { foreground: teal } },
    { scope: ["markup.deleted", "invalid"], settings: { foreground: pink } },
  ],
};
