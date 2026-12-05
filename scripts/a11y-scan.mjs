/**
 * Scan d'accessibilité (axe, WCAG 2.x A et AA) de toutes les URL du sitemap.
 * Usage : lancer le site (npm run build && npm start), puis
 *   node scripts/a11y-scan.mjs [baseUrl]        (par défaut http://localhost:3000)
 * Utilise le Chrome installé sur la machine (aucun navigateur téléchargé).
 * Sortie : violations par règle et par URL, et un fichier JSON à la racine (a11y-report.json).
 */
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { writeFileSync } from "node:fs";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext();
// Pas d'envoi vers Google Analytics pendant le scan.
await context.route(/google-analytics\.com|googletagmanager\.com/, (route) => route.abort());
const page = await context.newPage();

const report = [];
const byRule = {};
for (const path of paths) {
  await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const violations = result.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    count: v.nodes.length,
    targets: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
  }));
  for (const v of violations) {
    byRule[v.id] ??= { pages: 0, nodes: 0 };
    byRule[v.id].pages += 1;
    byRule[v.id].nodes += v.count;
  }
  report.push({ path, violations });
  console.log(`${path} : ${violations.length ? violations.map((v) => `${v.id} x${v.count}`).join(", ") : "aucune violation"}`);
}
await browser.close();

console.log("\nPar règle :", JSON.stringify(byRule, null, 2));
writeFileSync("a11y-report.json", JSON.stringify({ base, date: new Date().toISOString(), byRule, report }, null, 2));
