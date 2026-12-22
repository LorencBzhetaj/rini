// Notifies Bing/Yandex (IndexNow) about every URL in the live sitemap.
// Run after a deploy: node scripts/indexnow.mjs
const HOST = "www.mbcartongesso.com";
const KEY = "880dbd7813166b6854636e4e01f709b3"; // public/<KEY>.txt must exist on the live site

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URL`);
