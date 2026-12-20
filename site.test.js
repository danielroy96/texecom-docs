import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const sitemap = read("dist/sitemap-0.xml");
const routes = [
  "/",
  ...readdirSync("src/guides").map((file) => "/" + file.replace(/\.md$/, "/")),
];
const titles = new Set();
for (const path of routes) {
  test(path + " metadata, headings, links and assets", () => {
    const html = read("dist" + path + "index.html");
    const url = "https://texecom.danroy.uk" + path;
    assert.ok(sitemap.includes("<loc>" + url + "</loc>"));
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    const title = html.match(/<title>(.+?)<\/title>/)[1];
    assert.ok(!titles.has(title));
    titles.add(title);
    assert.doesNotMatch(html, /<script(?![^>]*src=)/);
    for (const [, ref] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      const { pathname, hash } = new URL(ref, url);
      const file = "dist" + pathname + (pathname.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(file), ref);
      if (hash) assert.ok(read(file).includes('id="' + hash.slice(1) + '"'), ref);
    }
  });
}
test("Compose download matches the guide", () => {
  assert.ok(read("src/guides/docker.md").includes(read("public/compose.yaml")));
});
test("Bridge page carries the wiring diagram, labelled for screen readers", () => {
  const html = read("dist/bridge/index.html");
  assert.match(html, /<svg[^>]*role="img"[^>]*aria-labelledby="wiring-title wiring-desc"/);
  assert.ok(html.includes('id="wiring-desc"'));
});
