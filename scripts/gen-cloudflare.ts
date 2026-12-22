/**
 * gen-cloudflare.ts — skriver de filer, Cloudflare Pages skal bruge ud over
 * selve det statiske site. Kører automatisk før build (prebuild).
 *  - public/_redirects: gamle stier → nye (se lib/redirects.ts)
 *  - public/indexnow-key.txt: kun hvis INDEXNOW_KEY er sat ved build
 */
import { rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { REDIRECTS } from "../lib/redirects";

const PUBLIC = path.join(process.cwd(), "public");

writeFileSync(
  path.join(PUBLIC, "_redirects"),
  REDIRECTS.map((r) => `${r.fra} ${r.til} 308`).join("\n") + "\n",
  "utf8"
);

const noeglefil = path.join(PUBLIC, "indexnow-key.txt");
const noegle = process.env.INDEXNOW_KEY;
if (noegle) writeFileSync(noeglefil, noegle, "utf8");
else rmSync(noeglefil, { force: true });

console.log(
  `_redirects opdateret — ${REDIRECTS.length} redirect(s). IndexNow-nøgle: ${noegle ? "ja" : "nej"}.`
);
