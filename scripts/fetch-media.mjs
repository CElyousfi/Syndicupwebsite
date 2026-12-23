// Pose dans public/media/v2 les vidéos et images animées des scènes peintes et
// des films « En situation » (44 fichiers, 24 Mo), avant `next build`.
//
// Pourquoi au build : ces fichiers ont été produits hors du dépôt (déc. 2026)
// et n'ont pas pu y être déposés. Ils tiennent dans UNE archive, vérifiée par
// son empreinte. Les affiches (.jpg) sont, elles, dans le dépôt : si l'archive
// est injoignable, le site se construit quand même et chaque scène reste sur
// son affiche, immobile.
//
// À faire avant une mise en ligne durable : déposer le contenu de l'archive
// dans public/media/v2 (git), puis retirer ce script et son appel.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ARCHIVE = {
  url: "https://d2ol7oe51mr4n9.cloudfront.net/user_3KPt2Irzw1JtWTWVPuKFINSjv2H/25789c4d-a5ab-4fc9-ad04-cd41011df303.tar",
  sha256: "32b1208252a301b289e96a8eea32ae317c70eebfe2fccaf78cc58eab0d031279",
};
const OUT = path.join(process.cwd(), "public", "media", "v2");
const STAMP = path.join(OUT, ".archive");

async function download() {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const res = await fetch(ARCHIVE.url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      console.warn(`[media] tentative ${attempt}/3 : ${err instanceof Error ? err.message : err}`);
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  return null;
}

async function main() {
  try {
    if ((await readFile(STAMP, "utf8")).trim() === ARCHIVE.sha256) {
      console.log("[media] déjà en place");
      return;
    }
  } catch {
    /* première fois */
  }

  const buf = await download();
  if (!buf) {
    console.warn("[media] archive injoignable : les scènes resteront sur leur affiche.");
    return;
  }
  if (createHash("sha256").update(buf).digest("hex") !== ARCHIVE.sha256) {
    console.warn("[media] empreinte inattendue : archive ignorée.");
    return;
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
    if (regular && /^[A-Za-z0-9][A-Za-z0-9._-]*\.(mp4|avif|webp)$/.test(name)) {
      await writeFile(path.join(OUT, name), buf.subarray(offset, offset + size));
      count += 1;
    }
    offset += Math.ceil(size / 512) * 512;
  }
  await writeFile(STAMP, `${ARCHIVE.sha256}\n`);
  console.log(`[media] ${count} fichiers posés dans public/media/v2`);
}

main().catch((err) => {
  console.warn(`[media] ignoré : ${err instanceof Error ? err.message : err}`);
});
