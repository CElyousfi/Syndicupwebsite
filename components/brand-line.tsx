import type { CSSProperties } from "react";

/**
 * Un trait de marque vivant : le ruban cursif qui passe derrière les chiffres,
 * les bandeaux et les fonds de section. Il ne reste jamais figé — il se balance
 * à peine, et un reflet le parcourt d'un bout à l'autre, sans fin et sans
 * couture (le motif du reflet mesure exactement la longueur du tracé).
 *
 * À poser dans un <svg>. En mouvement réduit, le trait reste immobile.
 */
export function BrandLine({
  d,
  stroke,
  strokeWidth,
  transform,
  glint = "#fff",
  glintOpacity,
  duration = 11,
  delay = 0,
  draw = false,
}: {
  d: string;
  stroke: string;
  strokeWidth: number;
  /** Retournement ou déplacement du tracé (attribut SVG) : le balancement se fait à l'intérieur. */
  transform?: string;
  /** Couleur du reflet ; blanc par défaut. Derrière un texte blanc, prendre la teinte du fond : le texte reste lisible. */
  glint?: string;
  /** Opacité du reflet (0,34 par défaut). */
  glintOpacity?: number;
  /** Durée d'un passage du reflet, en secondes. */
  duration?: number;
  /** Décalage de départ, pour que deux traits voisins ne bougent jamais ensemble. */
  delay?: number;
  /** Le trait se trace à l'arrivée de son bloc (il lui faut un parent `data-watch`). */
  draw?: boolean;
}) {
  return (
    <g transform={transform}>
      <g
        className="brand-line"
        style={
          {
            ["--line-t" as string]: `${duration}s`,
            ["--line-d" as string]: `${-delay}s`,
            ...(glintOpacity !== undefined ? { ["--glint-o" as string]: glintOpacity } : {}),
          } as CSSProperties
        }
      >
        <path
          d={d}
          pathLength={1}
          className={draw ? "draw-path" : undefined}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={d}
          pathLength={1}
          className="brand-line-glint"
          stroke={glint}
          strokeWidth={strokeWidth * 0.46}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </g>
  );
}
