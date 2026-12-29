import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// A plain `next build` writes the documents to server/app. On Vercel, NEXT_ADAPTER_PATH
// is set and Next stores those same documents under server/route-cache instead.
const outputRoots = ["app", "route-cache"]
  .map((name) => path.join(process.cwd(), ".next/server", name))
  .filter((directory) => fs.existsSync(directory));
function htmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(filename) : entry.name.endsWith(".html") ? [filename] : [];
  });
}

let pages = 0;
let articles = 0;
const builtPaths = new Set();
const blogLinks = new Map();
for (const filename of outputRoots.flatMap((directory) => htmlFiles(directory))) {
  if (path.basename(filename).startsWith("_")) continue;
  const html = fs.readFileSync(filename, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  assert.match(html, /<link rel="icon" href="\/blog\/brand-icon\.svg"[\s/>]/, `Missing Lumara favicon: ${filename}`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  assert.ok(canonical, `Missing canonical: ${filename}`);
  assert.match(canonical[1], /^https:\/\/lumara\.id\/blog(?:\/|$)/, filename);
  assert.ok(!/localhost|127\.0\.0\.1|\[::1\]/i.test(canonical[1]), filename);
  assert.ok(!canonical[1].includes("/blog/blog"), filename);
  const page = new URL(canonical[1]);
  builtPaths.add(page.pathname);
  assert.equal(html.match(/<h1\b/g)?.length, 1, `Expected one H1: ${filename}`);
  assert.match(html, /<a\b[^>]*href="\/blog\/llms\.txt"/, `Missing text index link: ${filename}`);
  const alternates = new Map(Array.from(html.matchAll(/<link rel="alternate" type="([^"]+)" href="([^"]+)"/g),
    ([, type, href]) => [type, href]));
  assert.equal(alternates.get("application/rss+xml"), "https://lumara.id/blog/feed.xml", filename);
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const link = new URL(href, page);
    if (link.origin !== page.origin) continue;
    assert.doesNotMatch(link.pathname, /^\/(?:foundations|tax-and-reporting|compliance|posts)(?:\/|$)/,
      `Missing /blog prefix on ${href} in ${page.pathname}`);
    // The text index and Markdown alternates are route handlers, not HTML pages.
    if (link.pathname === "/blog/llms.txt" || link.pathname.endsWith("/markdown")) continue;
    if (link.pathname.startsWith("/blog/worksheets/") && link.pathname.endsWith(".xlsx")) {
      const worksheet = path.join("public", link.pathname.slice("/blog/".length));
      assert.ok(fs.statSync(worksheet, { throwIfNoEntry: false })?.isFile(),
        `Missing worksheet from ${page.pathname}: ${link.pathname}`);
      continue;
    }
    if (link.pathname.startsWith("/blog/")) {
      blogLinks.set(link.pathname, page.pathname);
    }
  }
  for (const match of html.matchAll(/<meta (?:property|name)="(?:og:url|og:image|twitter:image)" content="([^"]+)"/g)) {
    assert.match(match[1], /^https:\/\/lumara\.id\//, `Invalid social URL: ${filename}`);
    assert.ok(!match[1].includes("localhost"), filename);
  }
  if (html.includes('property="og:type" content="article"')) {
    assert.equal(alternates.get("text/markdown"), `${page.href}/markdown`, filename);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(json, `Missing article schema: ${filename}`);
    const graph = JSON.parse(json[1])["@graph"];
    const article = graph.find((item) => item["@type"] === "BlogPosting");
    assert.equal(article.url, canonical[1], filename);
    assert.equal(article.author.name, "Jacqueline Yusak", filename);
    assert.equal(article.author.url, "https://lumara.id/about#jacqueline", filename);
    assert.equal(article.author.jobTitle, "Founder & Director", filename);
    assert.ok(html.includes(`<a href="${article.author.url}">${article.author.name}</a>`), filename);
    const published = html.match(/<time dateTime="([^"]+)"/i)?.[1];
    const updated = html.match(/Updated <time dateTime="([^"]+)"/i)?.[1];
    assert.equal(article.datePublished, published, filename);
    assert.equal(article.dateModified, updated, filename);
    if (updated) assert.ok(updated > published, `Invalid update date: ${filename}`);
    assert.equal(article.publisher["@id"], "https://lumara.id#business", filename);
    articles++;
  }
  pages++;
}
for (const [target, source] of blogLinks) {
  assert.ok(builtPaths.has(target), `Broken or unpublished blog link from ${source} to ${target}`);
}
assert.ok(pages > 0 && articles >= 7, `Expected generated blog archives and articles, found ${pages} pages and ${articles} articles`);
console.log(`SEO build check passed: ${pages} pages, ${articles} articles, canonicals, text alternates, bylines and dates.`);
