"use client";

import { BrandLine } from "@/components/brand-line";
import { SCRIBBLES } from "@/components/brand-paths";
import { Cover } from "@/components/cover";
import { useDragMarquee } from "@/components/use-drag-marquee";
import type { Stat } from "@/content/types";

/**
 * Ruban de preuves : des cartes arrondies qui défilent en continu — une
 * peinture, puis la grande carte de couleur qui porte le chiffre que cette
 * peinture raconte (12 feuilles pour « 12/12 », un sablier pour « 48 h »…).
 * On peut l'attraper à la souris et le tirer dans les deux sens.
 *
 * Chaque carte-chiffre est posée sur une couleur pleine, avec la boucle de
 * marque — toujours la même, toujours au même endroit — en filigrane blanc :
 * la signature qui rend les cartes reconnaissables d'un coup d'œil.
 */

/**
 * Recette de la référence, relevée dans ses SVG : une carte carrée, un
 * dégradé de deux nuances d'une même teinte, puis UN long gribouillis cursif
 * (trait de ~32 sur 256, bouts ronds) dans une troisième nuance de la même
 * teinte, qui déborde du cadre. Trois teintes en rotation ; chaque carte a
 * son propre dessin (components/brand-paths.ts), qui se trace quand elle
 * entre à l'écran.
 */
const STAT_TONES = [
  { from: "#1b7049", to: "#25905f", stroke: "#2f9f6a", text: "text-white" },
  { from: "#e6f59a", to: "#d3ec6e", stroke: "#eef9bd", text: "text-ink" },
  { from: "#3f6771", to: "#52818c", stroke: "#6493a0", text: "text-white" },
] as const;

type Photo = { image: string; alt: string };
type Card = { kind: "photo"; photo: Photo } | { kind: "stat"; stat: Stat; index: number };

/** Une peinture, puis le chiffre qu'elle raconte : la photo n° i précède le chiffre n° i. */
function interleave(stats: Stat[], photos: Photo[]): Card[] {
  const cards: Card[] = [];
  stats.forEach((stat, i) => {
    const photo = photos[i % photos.length] as Photo;
    cards.push({ kind: "photo", photo }, { kind: "stat", stat, index: i });
  });
  return cards;
}

export function ProofRibbon({ stats, photos }: { stats: Stat[]; photos: Photo[] }) {
  const { trackRef, firstRef, dragging, viewportProps } = useDragMarquee({ speed: 44 });
  if (photos.length === 0) return null;
  const cards = interleave(stats, photos);

  const track = (duplicate: boolean) => (
    <div
      ref={duplicate ? undefined : firstRef}
      className="flex shrink-0 gap-6 pe-6"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {cards.map((card, i) =>
        card.kind === "photo" ? (
          <div
            key={`p-${i}`}
            className="relative h-[256px] w-[256px] shrink-0 overflow-hidden rounded-[22px] bg-ground-dim"
          >
            <Cover src={card.photo.image} alt={duplicate ? "" : card.photo.alt} sizes="512px" />
          </div>
        ) : (
          <div
            key={`s-${i}`}
            className={`relative flex h-[256px] w-[256px] shrink-0 flex-col justify-center overflow-hidden rounded-[22px] px-7 ${STAT_TONES[card.index % STAT_TONES.length]!.text}`}
          >
            <svg viewBox="0 0 256 256" aria-hidden="true" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id={`stat-g-${card.index}-${duplicate ? "b" : "a"}`} x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor={STAT_TONES[card.index % STAT_TONES.length]!.from} />
                  <stop offset="1" stopColor={STAT_TONES[card.index % STAT_TONES.length]!.to} />
                </linearGradient>
              </defs>
              <rect width="256" height="256" fill={`url(#stat-g-${card.index}-${duplicate ? "b" : "a"})`} />
              <BrandLine
                d={SCRIBBLES[card.index % SCRIBBLES.length]!}
                stroke={STAT_TONES[card.index % STAT_TONES.length]!.stroke}
                strokeWidth={32}
                duration={2.4}
              />
            </svg>
            <span className="relative flex items-baseline gap-1.5">
              <span className="tnum text-[54px] font-bold leading-none tracking-[-0.03em]">
                {card.stat.value}
              </span>
              {card.stat.unit && (
                <span className="text-[20px] font-semibold leading-none opacity-90">{card.stat.unit}</span>
              )}
            </span>
            <span className="relative mt-3.5 block max-w-[180px] text-[22px] font-semibold leading-[1.15] text-pretty opacity-95">
              {card.stat.caption}
            </span>
          </div>
        ),
      )}
    </div>
  );

  return (
    <div
      {...viewportProps}
      className={`marquee ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ touchAction: "pan-y" }}
    >
      <div ref={trackRef} className="flex will-change-transform">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
