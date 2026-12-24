"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Un trait de marque qui se dessine : le ruban cursif derrière les chiffres,
 * les bandeaux et les fonds de section se trace d'un bout à l'autre chaque fois
 * que son bloc arrive à l'écran, puis reste posé. Rien ne circule dedans.
 *
 * À poser dans un <svg>. Sans JavaScript ou en mouvement réduit, le trait est
 * simplement là, entier (règle du site : rien n'est masqué sans `data-motion`).
 */
export function BrandLine({
  d,
  stroke,
  strokeWidth,
  transform,
  duration = 2.6,
  delay = 0,
}: {
  d: string;
  stroke: string;
  strokeWidth: number;
  /** Retournement ou déplacement du tracé (attribut SVG). */
  transform?: string;
  /** Durée du tracé, en secondes. */
  duration?: number;
  /** Retard avant de commencer à tracer, en secondes. */
  delay?: number;
}) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      g.dataset.drawn = "1";
      return;
    }
    // On observe le <svg> entier : un tracé qui déborde de son cadre n'a pas de boîte fiable.
    const target: Element = g.ownerSVGElement ?? g;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) g.dataset.drawn = "1";
        // Sorti de l'écran : on réarme, le trait se retracera au prochain passage.
        else delete g.dataset.drawn;
      },
      { threshold: 0.2 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <g transform={transform}>
      <g
        ref={ref}
        className="brand-line"
        style={{ ["--draw-t" as string]: `${duration}s`, ["--draw-d" as string]: `${delay}s` } as CSSProperties}
      >
        <path d={d} pathLength={1} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}
