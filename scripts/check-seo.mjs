import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const read = path => readFileSync(join("dist", path), "utf8");
const pages = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
assert(pages.length > 1);
const base = new URL(pages[0]).origin;
assert(read("robots.txt").includes(`Sitemap: ${base}/sitemap.xml`));
const titles = new Set();
const descriptions = new Set();
for (const url of pages) {
  const path = new URL(url).pathname;
  const html = read(join(path, "index.html"));
  const head = html.split("</head>")[0];
  assert(head.includes(`rel="canonical" href="${url}"`), url);
  assert(head.includes(`property="og:url" content="${url}"`), url);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  assert.equal(head.match(/<title>/g)?.length, 1, url);
  titles.add(head.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(head.match(/name="description" content="([^"]+)"/)[1]);
  const image = new URL(head.match(/property="og:image" content="([^"]+)"/)[1]);
  assert.equal(image.origin, base);
  assert(existsSync(join("dist", image.pathname)));
  const data = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  for (const type of ["Person", "WebSite", "WebPage"]) {
    assert(data["@graph"].some(item => item["@type"] === type));
  }
  for (const [, ref] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const target = new URL(ref, url);
    if (target.pathname.endsWith("/")) {
      assert(pages.includes(base + target.pathname), ref);
      if (target.hash) assert(read(join(target.pathname, "index.html")).includes(`id="${target.hash.slice(1)}"`), ref);
    } else assert(existsSync(join("dist", decodeURIComponent(target.pathname))), ref);
  }
  if (url !== pages[0]) assert(read("index.html").includes(`href="${path}"`));
}
assert.equal(titles.size, pages.length);
assert.equal(descriptions.size, pages.length);
assert(read("404.html").includes('content="noindex"'));
console.log(`SEO and internal links verified on ${pages.length} pages`);
