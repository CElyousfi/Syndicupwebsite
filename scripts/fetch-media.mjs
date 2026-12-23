// Pose dans public/media/v2, avant `next build`, les médias produits hors du
// dépôt (déc. 2026) :
//   · v3 — les boucles des scènes peintes et leurs images animées, les films ;
//   · v4 — le film du fold (la résidence en coupe), les 65 peintures propres à
//          chaque section (art-*.webp) et les 3 films remis au niveau sonore.
// Chaque lot tient dans UNE archive, vérifiée par son empreinte.
//
// Les affiches (.jpg) sont dans le dépôt : sans le lot v3, chaque boucle reste
// sur son affiche, immobile — le site se construit quand même. Le lot v4, lui,
// porte des images qui n'ont pas d'affiche : s'il manque, sur Vercel, le build
// s'arrête plutôt que de publier des pages aux images cassées.
//
// À faire avant une mise en ligne durable : déposer le contenu des archives
// dans public/media/v2 (git), puis retirer ce script et son appel.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://d2ol7oe51mr4n9.cloudfront.net/user_3KPt2Irzw1JtWTWVPuKFINSjv2H";
const ARCHIVES = [
  {
    name: "v3",
    url: `${BASE}/3efbdcd2-2790-4a6c-bd9e-06250a337045.tar`,
    sha256: "c41bef9e8090d70543fdbc1704e3a9bba74dc677153add3db3f822e9640230e0",
    // Remplacés par le lot v4 : l'ancien film du fold, les 3 films refaits.
    skip: /^(fold-residence-v4|film-(cabinet|paiement|hote)-v1)[.-]/,
    required: false,
  },
  {
    name: "v4",
    url: `${BASE}/f6075bd9-0d0f-47ea-94e4-381d8d157f2c.tar`,
    sha256: "2b494161cba88f04cb26f8c18eeb775d28fcd51bd589f65bfdbbb82c4d02b24f",
    skip: null,
    required: true,
  },
];
const OUT = path.join(process.cwd(), "public", "media", "v2");

async function download(url) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      console.warn(`[media] tentative ${attempt}/3 : ${err instanceof Error ? err.message : err}`);
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  return null;
}

/** Vrai si le lot est en place (ou vient d'être posé). */
async function place(archive) {
  const stamp = path.join(OUT, `.archive-${archive.name}`);
  try {
    if ((await readFile(stamp, "utf8")).trim() === archive.sha256) {
      console.log(`[media] lot ${archive.name} déjà en place`);
      return true;
    }
  } catch {
    /* première fois */
  }

  const buf = await download(archive.url);
  if (!buf) {
    console.warn(`[media] lot ${archive.name} injoignable.`);
    return false;
  }
  if (createHash("sha256").update(buf).digest("hex") !== archive.sha256) {
    console.warn(`[media] lot ${archive.name} : empreinte inattendue, archive ignorée.`);
    return false;
  }

  // Archive tar simple : des fichiers à plat, noms courts. Rien d'autre n'est accepté.
  await mkdir(OUT, { recursive: true });
  let offset = 0;
  let count = 0;
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    const name = header.subarray(0, 100).toString("utf8").replace(/\0[\s\S]*$/, "");
    if (!name) break;
    const size = Number.parseInt(header.subarray(124, 136).toString("utf8").replace(/\0[\s\S]*$/, "").trim(), 8) || 0;
    const type = header[156];
    offset += 512;
    const regular = type === 0 || type === 48; // "\0" ou "0"
    const wanted = /^[A-Za-z0-9][A-Za-z0-9._-]*\.(mp4|avif|webp)$/.test(name) && !archive.skip?.test(name);
    if (regular && wanted) {
      await writeFile(path.join(OUT, name), buf.subarray(offset, offset + size));
      count += 1;
    }
    offset += Math.ceil(size / 512) * 512;
  }
  await writeFile(stamp, `${archive.sha256}\n`);
  console.log(`[media] lot ${archive.name} : ${count} fichiers posés dans public/media/v2`);
  return true;
}

async function main() {
  let missingRequired = false;
  for (const archive of ARCHIVES) {
    let ok = false;
    try {
      ok = await place(archive);
    } catch (err) {
      console.warn(`[media] lot ${archive.name} ignoré : ${err instanceof Error ? err.message : err}`);
    }
    if (!ok && archive.required) missingRequired = true;
    if (!ok && !archive.required) console.warn("[media] les scènes de ce lot resteront sur leur affiche.");
  }
  if (missingRequired) {
    if (process.env.VERCEL) {
      console.error("[media] le lot des peintures manque : build arrêté pour ne pas publier d'images cassées.");
      process.exit(1);
    }
    console.warn("[media] le lot des peintures manque (hors Vercel : on continue, les images art-*.webp seront absentes).");
  }
}

main();
