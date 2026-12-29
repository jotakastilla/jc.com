// Run against a started build: node scripts/seo-smoke.mjs http://localhost:3000
// For a Preview build, append --preview. This script uses GET only.
import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://127.0.0.1:3000");
const preview = process.argv.includes("--preview");
const official = "https://academy.localreset.com";
const headers = { "User-Agent": "Local Reset SEO smoke test" };
const get = async (path) => {
  const response = await fetch(new URL(path, base), { headers, redirect: "manual" });
  return { status: response.status, xrobots: response.headers.get("x-robots-tag") || "", html: await response.text() };
};
const robots = (html) => {
  const tag = html.match(/<meta\b[^>]*\bname="robots"[^>]*>/i)?.[0] || "";
  return tag.match(/\bcontent="([^"]*)"/i)?.[1] || "";
};
const visible = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const home = await get("/");
assert.equal(home.status, 200);
assert.match(home.html, /<title>Formación en audio, vídeo e IA \| Local Reset Academy<\/title>/);
assert.match(home.html, /name="webinar_consent"/);
assert.match(home.html, /name="course_updates"/);
assert.match(home.html, /name="interest"/);
assert.equal(/noindex/i.test(home.xrobots), preview, "preview/production indexing header");

const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
const urls = [...sitemap.html.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
assert(urls.length > 0);
assert.equal(new Set(urls.map((url) => url.href)).size, urls.length);
for (const url of urls) {
  assert.equal(url.origin, official);
  const page = await get(url.pathname);
  assert.equal(page.status, 200, url.pathname);
  assert(!/noindex/i.test(robots(page.html)), url.pathname);
  assert.equal(/noindex/i.test(page.xrobots), preview, url.pathname);
  assert.match(page.html, /rel="canonical"/, url.pathname);
  if (url.pathname.startsWith("/contenidos/")) {
    const text = visible(page.html);
    assert(text.split(" ").length >= 100, `Visible article extract: ${url.pathname}`);
    assert(text.includes("Descubre nuestro webinar gratuito"), url.pathname);
  }
}
for (const path of ["/webinar", "/registro", "/perfil", "/premium", "/dashboard", "/iniciar-sesion", "/recuperar-acceso", "/actualizar-contrasena", "/pago-confirmado", "/directos", "/masterclass/idea-y-concepto"]) {
  const page = await get(path);
  assert.equal(page.status, 200, path);
  assert.match(robots(page.html), /noindex/i, path);
}
for (const path of ["/contenidos/no-existe-auditoria", "/masterclass/no-existe-auditoria"]) {
  assert.equal((await get(path)).status, 404, path);
}
console.log(`SEO smoke OK: ${urls.length} sitemap URLs; registration controls, visible excerpts, noindex, canonical and 404 verified.`);
