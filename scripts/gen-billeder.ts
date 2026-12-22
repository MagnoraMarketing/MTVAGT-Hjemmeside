/**
 * gen-billeder.ts — scanner /public/img og genererer lib/billed-manifest.ts.
 * Kør efter du har lagt rigtige billeder i /public/img:  npm run billeder
 * Kører også automatisk før dev og build.
 * Laver desuden nedskalerede webp-udgaver i /public/img/opt til next/image
 * (se lib/billed-loader.ts), da det statiske site ikke har en billedserver.
 */
import { readdirSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { BILLED_STOERRELSER, ENHEDS_BREDDER } from "../lib/billed-stoerrelser";

const IMG_DIR = path.join(process.cwd(), "public", "img");
const OPT_DIR = path.join(IMG_DIR, "opt");
const OUT = path.join(process.cwd(), "lib", "billed-manifest.ts");
const EXTS = new Set([".webp", ".avif", ".jpg", ".jpeg", ".png"]);

const kort: Record<string, string> = {};

if (existsSync(IMG_DIR)) {
  for (const fil of readdirSync(IMG_DIR)) {
    const ext = path.extname(fil).toLowerCase();
    if (!EXTS.has(ext)) continue;
    const navn = path.basename(fil, ext);
    // Foretræk webp/avif hvis flere formater findes for samme navn.
    if (!kort[navn] || ext === ".webp" || ext === ".avif") {
      kort[navn] = `/img/${fil}`;
    }
  }
}

async function main() {
  rmSync(OPT_DIR, { recursive: true, force: true });
  mkdirSync(OPT_DIR, { recursive: true });

  const bredder: Record<string, number> = {};
  let antal = 0;
  for (const [navn, sti] of Object.entries(kort)) {
    const kilde = path.join(process.cwd(), "public", sti);
    const { width } = await sharp(kilde).metadata();
    if (!width) throw new Error(`Kan ikke læse bredden på ${sti}`);
    bredder[navn] = width;
    const maal = new Set(
      [...BILLED_STOERRELSER, ...ENHEDS_BREDDER].map((b) => Math.min(b, width))
    );
    await Promise.all(
      [...maal].map((b) =>
        sharp(kilde)
          .resize({ width: b })
          .webp({ quality: 75 })
          .toFile(path.join(OPT_DIR, `${navn}-${b}.webp`))
      )
    );
    antal += maal.size;
  }

  const indhold = `// AUTO-GENERERET af scripts/gen-billeder.ts — rediger ikke i hånden.
// Kortlægger billed-navn → sti i /public/img.
export const BILLEDER: Record<string, string> = ${JSON.stringify(kort, null, 2)};

// Originalbredde pr. billede — bruges af lib/billed-loader.ts.
export const BILLED_BREDDER: Record<string, number> = ${JSON.stringify(bredder, null, 2)};
`;

  writeFileSync(OUT, indhold, "utf8");
  console.log(
    `billed-manifest.ts opdateret — ${Object.keys(kort).length} billede(r), ${antal} størrelser.`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
