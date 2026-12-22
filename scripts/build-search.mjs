/*
 * Write the search index for the Ask page, after `next build`, into out/pagefind/.
 *
 * One record for each question, deeper dive and page (src/lib/records.ts), so a result leads to the very answer and
 * not to the top of a long page. Before writing, it checks each record against the page the build just wrote: a result
 * must lead to a part that exists, and the words shown must be on that page. If one is not, the build stops.
 *
 * Only the files the page uses are written: no ready-made search screens, which the site does not use. Pagefind runs
 * here, at build time, and asks the network for nothing.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import * as pagefind from "pagefind";
import { records } from "../src/lib/records.ts";

const OUT = "out";
const fail = (why) => {
  console.error(`FAIL  search index: ${why}`);
  process.exit(1);
};
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The words of a built page, with the marks of the page taken out, so two copies can be compared. */
const words = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(ldquo|rdquo|quot|#x27|#39|amp|lt|gt|rsquo|lsquo);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">" })[e] ?? "'")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const list = records();
const pages = new Map();
for (const r of list) {
  if (/^https:/.test(r.url)) continue;
  const [where, part] = r.url.split("#");
  if (!pages.has(where)) {
    const html = await readFile(path.join(OUT, where, "index.html"), "utf8").catch(() => fail(`${r.url} has no page`));
    pages.set(where, { html, words: words(html) });
  }
  const page = pages.get(where);
  if (part && !page.html.includes(`id="${part}"`)) fail(`${where} has no part called #${part}`);
  if (r.room === "questions" || r.room === "handbook")
    for (const piece of [r.title, ...r.text.split(/(?<=[.!?…])\s+/)]) if (!page.words.includes(words(piece))) fail(`${r.url} does not say: ${piece}`);
}

const { index, errors } = await pagefind.createIndex({ forceLanguage: "en" });
if (!index) fail(errors.join("; "));
for (const r of list) {
  const { errors: wrong } = await index.addHTMLFile({
    url: r.url,
    content: `<!doctype html><html lang="en"><body><main data-pagefind-body><span data-pagefind-meta="id" data-pagefind-ignore>${escape(r.id)}</span><h1>${escape(r.title)}</h1><h2>${escape(r.also)}</h2><p>${escape(r.text)}</p></main></body></html>`,
  });
  if (wrong.length) fail(wrong.join("; "));
}
const { files } = await index.getFiles();
let bytes = 0;
let kept = 0;
for (const f of files) {
  if (/ui|component|highlight|playground/.test(path.basename(f.path))) continue;
  const to = path.join(OUT, "pagefind", f.path);
  await mkdir(path.dirname(to), { recursive: true });
  await writeFile(to, f.content);
  bytes += f.content.length;
  kept++;
}
await pagefind.close();
console.log(`ok    search index: ${list.length} records from ${pages.size} pages, ${kept} files, ${Math.round(bytes / 1024)} KB in ${OUT}/pagefind/`);
