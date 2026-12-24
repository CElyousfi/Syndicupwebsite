/**
 * Les dessins de marque : des traits cursifs, tous différents, qui se tracent
 * à l'arrivée de leur bloc (components/brand-line.tsx). Un dessin par endroit :
 * deux cartes voisines n'ont jamais le même.
 */

/** Gribouillis des cartes de chiffres (gabarit 256 × 256, trait de 32). */
export const SCRIBBLES = [
  "M -60 70 C 30 -40 150 10 128 100 C 106 190 -20 220 26 140 C 72 60 210 20 240 110 C 270 200 160 310 92 250 C 24 190 120 100 330 150",
  "M -50 210 C 0 60 150 -10 210 70 C 262 138 190 250 110 220 C 40 194 70 90 160 100 C 230 108 250 170 320 150",
  "M 310 40 C 200 -30 30 20 30 140 C 30 250 190 290 230 190 C 262 110 170 60 120 110 C 84 148 110 200 160 190",
  "M -40 60 C 40 150 90 -20 150 70 C 200 144 110 220 80 160 C 56 110 150 90 190 170 C 220 230 260 250 320 200",
  "M -30 200 C 60 300 220 240 190 150 C 164 70 60 80 80 150 C 100 220 250 200 250 100 C 250 30 180 -10 130 -40",
  "M -30 250 C -10 90 70 20 110 110 C 134 164 100 220 140 220 C 190 220 160 60 220 40 C 270 24 290 120 300 280",
  "M 290 30 C 180 -10 40 60 70 150 C 96 228 220 220 210 140 C 202 76 110 80 110 150 C 110 230 200 280 310 250",
  "M -40 30 C 90 10 210 40 200 110 C 190 180 50 150 50 220 C 50 280 200 280 310 220",
] as const;

/** Grands tracés des bandeaux pleine largeur (gabarit 1200 × 520, trait de 92). */
export const BAND_LINES = {
  cta: "M -120 380 C 120 60 380 40 420 260 C 460 480 160 520 260 300 C 360 80 700 -60 820 180 C 940 420 640 560 720 340 C 800 120 1120 60 1320 260",
  founder:
    "M -100 120 C 140 -60 420 60 380 260 C 346 430 150 400 220 260 C 300 100 600 140 700 300 C 790 440 980 470 1010 320 C 1036 190 900 150 880 260 C 860 380 1100 420 1320 180",
} as const;

/** Un dessin stable pour une clé donnée (identifiant de page + rang) : jamais le même que son voisin. */
export function scribbleFor(key: string, index: number): string {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return SCRIBBLES[(h + index) % SCRIBBLES.length]!;
}
