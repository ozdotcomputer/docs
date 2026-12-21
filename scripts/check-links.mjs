// Checks every internal href and src in the built site resolves to a file in dist/.
// starlight-links-validator covers docs pages; this also covers the landing, the
// /problems/ pages and the generated OpenAPI pages.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });

const resolves = (pathname) => {
  const target = join(dist, decodeURIComponent(pathname));
  return existsSync(target) && (!pathname.endsWith("/") || existsSync(join(target, "index.html")));
};

const broken = [];
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (url.startsWith("//") || resolves(url)) continue;
    broken.push(`${file.slice(dist.length)} -> ${url}`);
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links:\n${[...new Set(broken)].join("\n")}`);
  process.exit(1);
}
console.log("All internal links in dist/ resolve.");
