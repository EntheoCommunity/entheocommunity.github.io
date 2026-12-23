/*
 * Write L.E.X.I.'s corner for this home's other sites, after `next build`, into out/lexi/:
 *
 *   lexi.js      the companion of src/components/Companion.tsx, with React, in one file
 *   lexi.css     its look, every rule under #lexi so it touches nothing else on the page
 *   corner.txt   the resting corner as plain HTML, for a site to put in its pages (a link before, or without, lexi.js)
 *   bud.svg      the bud that HTML shows, in the same colours as the page around it
 *
 * The calendar, the record and the reading room are sites of their own at this same address, so they take these files
 * from /lexi/ and a change here reaches all of them at once. The rules a site follows are in README.md.
 *
 * The bundler is the webpack that Next.js carries inside itself, so no package is added. If a later Next.js stops
 * carrying it, this script stops the build with that said, and the site already live stays as it was.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out", "lexi");
const here = (p) => path.join(ROOT, p);
const require = createRequire(import.meta.url);
const fail = (why) => {
  console.error(`FAIL  L.E.X.I.'s corner: ${why}`);
  process.exit(1);
};

/* ---------------------------------------------------------------- the script */

const endpoint = process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "";

function bundle(name, entry, more = {}) {
  let webpack;
  try {
    ({ webpack } = require("next/dist/compiled/webpack/webpack"));
  } catch {
    fail("this Next.js no longer carries webpack. Add a bundler of our own to package.json and use it here.");
  }
  return new Promise((done) =>
    webpack(
      {
        mode: "production",
        target: ["web", "es2022"],
        context: ROOT,
        entry,
        output: { path: OUT, filename: name },
        devtool: false,
        performance: { hints: false },
        optimization: { minimize: false },
        resolve: {
          extensions: [".tsx", ".ts", ".mjs", ".js"],
          alias: {
            "next/link$": here("src/corner/link.tsx"),
            "next/navigation$": here("src/corner/navigation.ts"),
            "next/dynamic$": here("src/corner/dynamic.tsx"),
            "@": here("src"),
          },
        },
        module: {
          parser: { javascript: { dynamicImportMode: "eager" } },
          rules: [{ test: /\.tsx?$/, use: here("scripts/typescript-loader.mjs") }],
        },
        plugins: [
          new webpack.DefinePlugin({
            "process.env.NEXT_PUBLIC_ASK_ENDPOINT": JSON.stringify(endpoint),
            "process.env.NEXT_PUBLIC_LEXI_AWAY": JSON.stringify("1"),
          }),
        ],
        ...more,
      },
      (error, stats) => {
        if (error) fail(error.message);
        if (stats.hasErrors()) fail(stats.toString({ all: false, errors: true }));
        done();
      },
    ),
  );
}

await mkdir(OUT, { recursive: true });
await bundle("lexi.js", here("src/corner/main.tsx"));
const { minify } = require("next/dist/compiled/terser");
const small = await minify(await readFile(path.join(OUT, "lexi.js"), "utf8"), { format: { comments: /@license|@preserve/ } });
if (/process\.env/.test(small.code)) fail("a build setting was left unfilled in lexi.js");
await writeFile(path.join(OUT, "lexi.js"), small.code);

/* ---------------------------------------------------------------- the look */

/** Every selector under #lexi, out of its layer: another site's own rules are in no layer, and would win over one. */
function fit(css, keep = () => true) {
  const root = postcss.parse(css);
  root.walkComments((c) => void c.remove());
  root.walkAtRules("layer", (layer) => void layer.replaceWith(layer.nodes));
  root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    if (!keep(rule)) return void rule.remove();
    rule.selectors = rule.selectors.map((s) => `#lexi ${s}`);
  });
  root.walkAtRules((at) => {
    if (at.nodes && !at.nodes.length) at.remove();
  });
  return root.toString().replace(/\n\s*\n/g, "\n").trim();
}
const read = (p) => readFile(here(p), "utf8");
const links = postcss.parse(await read("src/app/globals.css"));
links.nodes = links.nodes.filter((n) => n.type === "atrule" && n.name === "layer");
const sheet = [
  "/* L.E.X.I.'s corner, written by scripts/build-corner.mjs in EntheoCommunity/entheocommunity.github.io. Do not edit. */",
  /* !important, because a site may well say the same of everything hidden. */
  "#lexi[hidden] { display: block !important; }",
  "#lexi { color: var(--ink); font-family: var(--font-sans); font-size: 1.0625rem; font-style: normal; font-weight: 400; line-height: 1.6; letter-spacing: normal; text-align: left; text-transform: none; }",
  fit(await read("src/corner/corner.css")),
  fit(links.toString(), (rule) => rule.selectors.every((s) => /^\.text-link\b/.test(s))),
  fit(await read("src/app/ask/ask.css")),
  fit(await read("src/components/companion.css")),
  "@media print { #lexi, #lexi[hidden] { display: none !important; } }",
].join("\n");
if (/url\(|@import/.test(sheet)) fail("lexi.css would fetch a file of its own");
postcss.parse(sheet).walkRules((rule) => {
  if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
  for (const s of rule.selectors) if (!s.startsWith("#lexi")) fail(`lexi.css would reach past the corner: ${s}`);
});
await writeFile(path.join(OUT, "lexi.css"), `${sheet}\n`);

/* ---------------------------------------------------------------- the bud, as plain HTML */

const tmp = path.join(ROOT, ".next", "lexi-bud.cjs");
await bundle("lexi-bud.cjs", here("src/corner/bud.tsx"), { target: "node", output: { path: path.dirname(tmp), filename: "lexi-bud.cjs", library: { type: "commonjs2" } } });
const { corner, drawing } = require(tmp);
await writeFile(path.join(OUT, "corner.txt"), `${corner}\n`);

/* A page's styles do not reach inside a drawing it only points at, but its colour names (--leaf and the others) do. So each
   part of the bud carries its own rules from companion.css, the resting ones only. */
const resting = [];
postcss.parse(await read("src/components/companion.css")).walkRules((rule) => {
  if (rule.parent.type === "atrule" && rule.parent.name !== "layer") return;
  const css = rule.nodes.filter((n) => n.type === "decl").map((d) => `${d.prop}:${d.value}`).join(";");
  for (const s of rule.selectors) {
    const m = s.match(/^(?:\.bud )?(\.bud-face )?(path|ellipse)?(?:\.(bud-\w+))?(\[data-petal(?:="-?\d")?\])?$/);
    if (m && m[0] && (m[2] || m[3])) resting.push({ face: !!m[1], tag: m[2], name: m[3], petal: m[4]?.slice(1, -1), css });
  }
});
const face = drawing.indexOf('class="bud-face"');
const parts = drawing
  .replace(/^<svg[^>]*>|<\/svg>$/g, "")
  .replace(/<(path|ellipse)([^>]*)>/g, (whole, tag, rest, at) => {
    const inFace = at + drawing.indexOf(">") + 1 > face;
    const css = resting.filter((r) => (!r.tag || r.tag === tag) && r.face === inFace && (!r.name || rest.includes(`class="${r.name}"`)) && (!r.petal || rest.includes(r.petal))).map((r) => r.css);
    if (!css.some((c) => /(^|;)fill:/.test(c))) fail(`the bud has a part with no colour: ${whole}`);
    return `<${tag}${rest} style="${css.join(";")}">`;
  });
await writeFile(path.join(OUT, "bud.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g id="bud">${parts}</g></svg>\n`);

console.log(`ok    L.E.X.I.'s corner: lexi.js ${Math.round(small.code.length / 1024)} KB, lexi.css ${Math.round(sheet.length / 1024)} KB in out/lexi/${endpoint ? "" : " (no ask endpoint set: it searches and does not ask)"}`);
