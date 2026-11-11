/*
 * Renders the Open Graph images (1200x630) and the Apple touch icon in the
 * Register identity. Run from the project root: node scripts/make-og.mjs
 * Needs Playwright with Chromium available.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = process.cwd();
/* Fonts are inlined as data URLs: a page set from a string may not load file:// fonts. */
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(path.join(ROOT, "node_modules/@fontsource-variable", pkg, "files", file)).toString("base64")}`;
const src = readFileSync(path.join(ROOT, "lib/content.ts"), "utf8");
const cases = [...src.matchAll(/slug: "([^"]+)", index: "(\d+)", mode: "([^"]+)", client: "[^"]+",\s*title: "([^"]+)",\s*summary: "([^"]+)"/g)]
  .map(([, slug, index, mode, title, summary]) => ({ slug, index, mode, title, summary }));

const esc = (s) => s.replace(/&/g, "&amp;");
const page = ({ cell, fx, title, sub, tab }) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(${font("archivo", "archivo-latin-wdth-normal.woff2")});font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(${font("martian-mono", "martian-mono-latin-wdth-normal.woff2")});font-weight:100 800;font-stretch:75% 112.5%}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#eef2ea;color:#0f1429;font-family:A;position:relative;overflow:hidden}
.bar{height:56px;display:flex;align-items:stretch;border-bottom:1px solid rgba(15,20,41,.18);font-size:20px}
.bar b{display:flex;align-items:center;padding:0 28px;font-weight:650;font-stretch:106%}
.bar span{display:flex;align-items:center;padding:0 20px;border-left:1px solid rgba(15,20,41,.18);font-family:M;font-size:15px;font-stretch:87.5%}
.bar .cell{width:150px;color:#424a62}
.bar .mail{margin-left:auto;background:#242cd4;color:#f0f4ec;font-family:A;font-weight:650;font-size:19px;padding:0 28px;border:0}
main{padding:56px 60px 0}
h1{font-weight:660;font-stretch:112%;letter-spacing:-.028em;line-height:.98;font-size:${title.length > 44 ? 68 : title.length > 30 ? 78 : 96}px;max-width:960px}
h1 i{font-style:normal;color:#242cd4;font-stretch:125%;font-weight:760}
p{margin-top:30px;font-size:27px;line-height:1.3;color:#424a62;max-width:880px}
.tabs{position:absolute;left:0;right:0;bottom:0;height:56px;display:flex;background:#e1e8dc;border-top:1px solid rgba(15,20,41,.18);font-size:19px}
.tabs span{display:flex;align-items:center;padding:0 26px;border-right:1px solid rgba(15,20,41,.18);color:#424a62;font-stretch:92%}
.tabs .on{background:#eef2ea;color:#0f1429;font-weight:650;font-stretch:108%;border-bottom:4px solid #242cd4}
.tabs .url{margin-left:auto;border:0;font-family:M;font-size:15px}
.sel{position:absolute;right:60px;top:116px;width:92px;height:92px;border:6px solid #242cd4}
.sel::after{content:"";position:absolute;right:-15px;bottom:-15px;width:20px;height:20px;background:#242cd4;outline:5px solid #eef2ea}
</style></head><body>
<div class="bar"><b>Sumanth Manjunath</b><span class="cell">${cell}</span><span>${fx}</span><span class="mail">Email me</span></div>
<main><h1>${title}</h1><p>${esc(sub)}</p></main><div class="sel"></div>
<div class="tabs"><span class="on">${tab}</span><span>Method</span><span>Work</span><span>Systems</span><span>Builds</span><span class="url">sumanthm.co.in</span></div>
</body></html>`;

const jobs = [{
  file: "public/og/og-home.png", size: [1200, 630],
  html: page({ cell: "Summary", fx: "=STRUCTURE(complex_problems)", tab: "Summary",
    title: "I bring <i>structure</i> to complex business and digital problems.",
    sub: "Digital strategy and transformation. Platforms, growth, operations, governance and AI-enabled tools." }),
}, ...cases.map((c) => ({
  file: `public/og/og-${c.slug}.png`, size: [1200, 630],
  html: page({ cell: `Case ${c.index}`, fx: `=CASE("${c.index}")`, tab: c.mode, title: esc(c.title), sub: c.summary }),
})), {
  file: "app/apple-icon.png", size: [180, 180],
  html: `<!doctype html><html><body style="margin:0">${readFileSync(path.join(ROOT, "app/icon.svg"), "utf8").replace("<svg ", '<svg width="180" height="180" ')}</body></html>`,
}];

const browser = await chromium.launch();
for (const job of jobs) {
  const pg = await browser.newPage({ viewport: { width: job.size[0], height: job.size[1] } });
  await pg.setContent(job.html, { waitUntil: "load" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(ROOT, job.file) });
  await pg.close();
  console.log("wrote", job.file);
}
await browser.close();
