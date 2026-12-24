import type { CSSProperties } from "react";

/**
 * Le lent travelling des peintures fixes (classe `art-drift`, app/globals.css).
 * Chaque image part d'un autre instant et dérive d'un autre côté, d'après son
 * nom : deux peintures voisines ne bougent jamais ensemble.
 */
export function driftStyle(src: string): CSSProperties {
  let h = 0;
  for (const ch of src) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return {
    ["--art-d" as string]: `-${h % 17}s`,
    ["--art-x" as string]: h % 2 ? "1" : "-1",
  };
}

/** Une peinture fixe se reconnaît à son chemin. */
export const isArt = (src: string) => src.includes("/art-");
