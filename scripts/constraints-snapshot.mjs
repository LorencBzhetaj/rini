// Repeatable before/after comparison of everything the redesign must not change.
//   node scripts/constraints-snapshot.mjs save  <file.json> [baseUrl]
//   node scripts/constraints-snapshot.mjs check <file.json> [baseUrl]
// Read-only: it only issues GET requests and never submits the form.
import { readFileSync, writeFileSync } from "node:fs";

const [mode, file, base = "http://127.0.0.1:3210"] = process.argv.slice(2);
const pages = [
  "/", "/lavori",
  "/lavori/soggiorno-led-pennello", "/lavori/parete-tv-led-indiretto", "/lavori/frame-led-geometrici", "/lavori/cucina-soffitto-cassettoni",
  "/controsoffitti-led", "/pareti-attrezzate", "/frame-led-geometrici", "/cartongesso-residenziale", "/illuminazione-lineare",
];
const redirects = ["/cartongesso-su-misura", "/montaggio-cartongesso", "/cartongesso-prezzo-al-mq"];
const services = pages.slice(6);

const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const text = (s) => decode(s.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? null;

async function readPage(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  const raw = await res.text();
  const html = raw.replace(/<script(?![^>]*ld\+json)[^>]*>.*?<\/script>/gs, "").replace(/<style[^>]*>.*?<\/style>/gs, "");
  const main = html.match(/<main[^>]*>(.*)<\/main>/s)?.[1] ?? "";
  const form = html.match(/<form[^>]*>.*?<\/form>/s)?.[0] ?? "";
  return {
    status: res.status,
    title: decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ""),
    description: decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
    canonical: html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? null,
    robots: html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? null,
    xRobotsTag: res.headers.get("x-robots-tag"),
    gaTag: (raw.match(/G-RD2N0DV1T9/g) ?? []).length > 0,
    jsonLd: all(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs),
    h1: all(html, /<h1[^>]*>(.*?)<\/h1>/gs).map(text),
    ids: all(html, /<(?:section|main|div)[^>]*\sid="([^"]+)"/g).sort(),
    links: [...new Set(all(html, /<a[^>]*\shref="([^"]+)"/g))].sort(),
    form: {
      action: attr(form, "action"), method: attr(form, "method"),
      fields: [...form.matchAll(/<(?:input|textarea)[^>]*>/g)].map(([t]) => `${attr(t, "name")}|${attr(t, "type") ?? "textarea"}|${/\srequired/.test(t) ? "required" : "optional"}`),
      subject: decode(attr(form.match(/<input[^>]*name="_subject"[^>]*>/)?.[0] ?? "", "value") ?? ""),
    },
    faq: [...main.matchAll(/<summary[^>]*>(.*?)<\/summary>\s*<p[^>]*>(.*?)<\/p>/gs)].map(([, q, a]) => [text(q), text(a)]),
    copy: all(main.replace(/<form.*?<\/form>/s, ""), /<(?:p|li|dd)[^>]*>(.*?)<\/(?:p|li|dd)>/gs).map(text).filter((s) => s.length > 14),
    mainText: text(main.replace(/></g, "> <")),
  };
}

const snapshot = { pages: {}, redirects: {} };
for (const path of pages) snapshot.pages[path] = await readPage(path);
for (const path of redirects) {
  const res = await fetch(base + path, { redirect: "manual" });
  snapshot.redirects[path] = [res.status, res.headers.get("location")];
}
snapshot.sitemap = all(await (await fetch(`${base}/sitemap.xml`)).text(), /<loc>(.*?)<\/loc>/g);
snapshot.robotsTxt = await (await fetch(`${base}/robots.txt`)).text();
snapshot.missing = (await fetch(`${base}/servizi`)).status;

if (mode === "save") {
  writeFileSync(file, JSON.stringify(snapshot, null, 1));
  console.log(`saved ${file}`);
} else {
  const before = JSON.parse(readFileSync(file, "utf8"));
  let failed = 0;
  const report = (ok, label, detail = "") => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${label}${ok ? "" : `\n     ${detail}`}`); };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  for (const path of pages) {
    const a = before.pages[path], b = snapshot.pages[path];
    for (const key of ["status", "title", "description", "canonical", "robots", "xRobotsTag", "gaTag", "form"]) report(same(a[key], b[key]), `${path} ${key}`, `${JSON.stringify(a[key])} -> ${JSON.stringify(b[key])}`);
    report(a.jsonLd.every((x) => b.jsonLd.includes(x)), `${path} structured data kept`);
    const ids = a.ids.filter((x) => !b.ids.includes(x));
    report(!ids.length, `${path} anchors kept`, ids.join(", "));
    // Links straight to a photo file are not pages: those photos now open in the gallery.
    // WhatsApp links keep the same number and now carry a first line of text.
    const kept = (x) => b.links.some((y) => y === x || (x.startsWith("https://wa.me/") && y.startsWith(`${x}?text=`)));
    const links = a.links.filter((x) => !/^\/(images|uploads)\//.test(x) && !kept(x));
    report(!links.length, `${path} link destinations kept`, links.join(", "));
    report(b.h1.length === 1, `${path} one H1: "${b.h1.join('" + "')}"`);
    if (services.includes(path)) {
      report(same(a.faq, b.faq) && b.faq.length > 0, `${path} FAQ identical (${b.faq.length})`);
      // Accepted on purpose: the decorative label above the FAQ, and a project sentence that described a photo order and a finished ceiling that the photos do not show.
      const accepted = /^FAQ · |La prima foto mostra la struttura durante la posa/;
      const lost = a.copy.filter((s) => !accepted.test(s) && !b.mainText.includes(s.replace(/^\d\d/, "")));
      report(!lost.length, `${path} service copy kept`, lost.join("\n     "));
    }
  }
  report(snapshot.pages["/"].h1[0] === "Cartongessista a Busca e Cuneo", "home H1 exact words");
  for (const key of ["redirects", "sitemap", "robotsTxt", "missing"]) report(same(before[key], snapshot[key]), key, `${JSON.stringify(before[key])} -> ${JSON.stringify(snapshot[key])}`);
  console.log(failed ? `\n${failed} FAILED` : "\nALL PASS");
  process.exitCode = failed ? 1 : 0;
}
