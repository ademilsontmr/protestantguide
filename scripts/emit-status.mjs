/** Writes dist/status.json, read by the control panel (monitor/): the articles of the daily routine and the size of the site. */
import fs from "node:fs";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";

const log = JSON.parse(fs.readFileSync("daily/log.json", "utf8")).slice(0, 60);
const paths = [...fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/protestantguide\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
const yearly = [...fs.readFileSync("docs/daily.md", "utf8").matchAll(/^\| `[a-z0-9/-]+` \| \d\d-\d\d \| (?:same|next) \|/gm)].length;
const diario = log.map((l) => ({ path: `/${l.id}/`, title: l.title, tipo: l.kind === "new" ? "novo" : "melhorado", date: l.date, t: l.t, ...(l.year && { year: l.year }) }));
const status = {
  built: new Date().toISOString(),
  pages: paths.length,
  sections: { artigos: PROTESTANT_ARTICLES.length, anuais: yearly, biblia: paths.filter((p) => /^\/bible\/./.test(p)).length },
  events: diario.map((d) => ({ t: d.t, new: d.tipo === "novo", n: 1, pages: [[d.path, d.title]] })),
  diario,
  pulados: JSON.parse(fs.readFileSync("daily/skipped.json", "utf8")).slice(0, 30).map((s) => ({ tipo: s.kind === "new" ? "novo" : "melhorado", assunto: s.subject, motivo: s.reason, date: s.date, t: s.t })),
};
fs.writeFileSync("dist/status.json", `${JSON.stringify(status)}\n`);
console.log(`Status for the panel: ${status.pages} pages, ${diario.length} articles of the routine`);
