// Tells Bing, Yandex, Seznam and Naver (and the answer engines that read their index) about every page.
// Usage: node scripts/indexnow.mjs [origin ...]   (run after a production deploy is live)
// With no arguments it reads the sitemaps of all three Nordora hosts. URLs are grouped by host,
// because IndexNow only accepts URLs on the host named in the request. The key file is public/<key>.txt,
// which every host serves (the proxy passes *.txt through untouched).
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_ORIGINS = [
  "https://www.nordoravital.com",
  "https://pro.nordoravital.com",
  "https://homeuse.nordoravital.com",
];

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const key = readdirSync(publicDir)
  .find((name) => /^[0-9a-f]{32}\.txt$/.test(name))
  ?.replace(/\.txt$/, "");
if (!key) throw new Error("No IndexNow key file in public/.");

const origins = (process.argv.length > 2 ? process.argv.slice(2) : DEFAULT_ORIGINS).map((o) =>
  o.replace(/\/$/, ""),
);

const urlsByHost = new Map();
for (const origin of origins) {
  const response = await fetch(`${origin}/sitemap.xml`);
  if (!response.ok) throw new Error(`${origin}/sitemap.xml: HTTP ${response.status}`);
  const xml = await response.text();
  for (const [, loc] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const host = new URL(loc).host;
    if (!urlsByHost.has(host)) urlsByHost.set(host, new Set());
    urlsByHost.get(host).add(loc);
  }
}

let failed = false;
for (const [host, urls] of urlsByHost) {
  const urlList = [...urls];
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted (202: key validation still pending).
  if (response.status !== 200 && response.status !== 202) failed = true;
  console.log(`IndexNow ${host}: ${urlList.length} URLs, HTTP ${response.status} ${response.statusText}`);
}
if (failed) process.exitCode = 1;
