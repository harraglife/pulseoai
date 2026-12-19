// Tests d'acceptation des pages, sur le site construit et lancé (npm run build && npm start).
// Ils vérifient ce que voient un visiteur et Google : chaque page du sitemap répond,
// a un seul titre h1, une adresse canonique, des données structurées lisibles,
// aucun tiret long ni « &apos; » visible ; les anciennes pages supprimées répondent 410.
// Lancer : BASE_URL=http://localhost:3123 node --test tests/acceptance/pages.test.mjs

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.pulseoai.fr";

async function get(path) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  return { status: res.status, html: await res.text() };
}

// Texte visible : sans scripts, styles ni balises.
function texteVisible(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    // Entités HTML qui s'affichent comme un tiret long, puis « &amp; » qui s'affiche « & ».
    .replace(/&mdash;|&#8212;|&#x2014;/gi, "\u2014")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const pages = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname);

// Anciennes pages supprimées : la liste du middleware (réponse 410).
const middleware = readFileSync(new URL("../../src/middleware.ts", import.meta.url), "utf8");
const bloc = middleware.slice(middleware.indexOf("matcher:"));
const supprimees = [...bloc.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);

test("le sitemap liste des pages", () => {
  assert.ok(pages.length > 10, `seulement ${pages.length} pages dans le sitemap`);
});

for (const path of pages) {
  test(`page ${path}`, async () => {
    const { status, html } = await get(path);
    assert.equal(status, 200, "la page doit répondre 200");

    const h1 = html.match(/<h1[\s>]/gi) ?? [];
    assert.equal(h1.length, 1, `il faut exactement un titre h1, trouvé ${h1.length}`);

    const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
    assert.ok(canonical, "adresse canonique absente");
    assert.ok(canonical[1].startsWith(SITE), `canonique hors du site : ${canonical[1]}`);

    for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
      assert.doesNotThrow(() => JSON.parse(m[1]), "données structurées (JSON-LD) illisibles");
    }

    const texte = texteVisible(html);
    assert.ok(!texte.includes("—"), "tiret long visible dans la page");
    assert.ok(!texte.includes("&apos;"), "« &apos; » visible dans la page");
  });
}

test("les anciennes pages supprimées répondent 410 et sont absentes du sitemap", async () => {
  assert.ok(supprimees.length > 0, "liste des pages supprimées introuvable dans src/middleware.ts");
  for (const path of supprimees) {
    const { status } = await get(path);
    assert.equal(status, 410, `${path} doit répondre 410`);
    assert.ok(!pages.includes(path), `${path} ne doit pas être dans le sitemap`);
  }
});

test("le formulaire de contact garde son champ piège à robots", async () => {
  const { status, html } = await get("/contact");
  assert.equal(status, 200);
  assert.match(html, /name="company_website"/, "champ piège company_website absent du formulaire");
});
