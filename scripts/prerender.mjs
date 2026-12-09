/* eslint-env node */
// Writes static HTML for each route into dist/, so crawlers that do not run
// JavaScript still read the full page. Runs after the client and SSR builds.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// Head tags that a route replaces with its own Helmet values.
const REPLACEABLE = [
  /<title>[\s\S]*?<\/title>/,
  /<meta\s+name="description"[\s\S]*?\/>/,
  /<link\s+rel="canonical"[\s\S]*?\/>/,
  /<meta\s+property="og:url"[\s\S]*?\/>/,
  /<meta\s+property="og:title"[\s\S]*?\/>/,
];

const ROUTES = [
  { url: "/", out: "index.html", ownHead: false },
  { url: "/privacy", out: "privacy.html", ownHead: true },
];

for (const route of ROUTES) {
  const { html, helmet } = render(route.url);
  let page = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const extra = [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join("\n    ");
  if (route.ownHead) {
    for (const re of REPLACEABLE) page = page.replace(re, "");
    page = page.replace("</head>", `    ${extra}\n  </head>`);
  } else {
    // The home head is already static; only add what Helmet adds (the FAQ schema).
    page = page.replace("</head>", `    ${helmet.script.toString()}\n  </head>`);
  }
  fs.writeFileSync(path.join(dist, route.out), page);
  console.log(`prerendered ${route.url} -> dist/${route.out} (${Math.round(html.length / 1024)} KB of markup)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
