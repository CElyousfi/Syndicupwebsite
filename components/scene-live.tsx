import { UiIcon } from "@/components/icons";
import { Scene } from "@/components/scene";
import type { Scene as SceneData } from "@/content/scenes";
import type { HeroChip } from "@/content/types";

/**
 * Une scène peinte, et par-dessus ce que le produit fait pendant ce temps :
 * une ou deux notifications nettes, en HTML, aux chiffres de la résidence de
 * démonstration. La peinture raconte la situation ; la notification dit ce que
 * SyndicUp en fait. Décoratif pour un lecteur d'écran : le texte du bloc dit
 * déjà la même chose.
 */
const TONE = {
  sage: "bg-action-tint text-action-deep",
  sand: "bg-sand-tint text-sand-deep",
  tosca: "bg-tosca-tint text-tosca",
  lilac: "bg-lilac-tint text-lilac",
} as const;

/** Où se posent la 1re et la 2e notification : en haut au départ, en bas à l'arrivée. */
const SPOT = ["scene-chip-a", "scene-chip-b"] as const;

export function SceneLive({
  scene,
  chips = [],
  sizes,
  className = "",
}: {
  scene: SceneData;
  chips?: HeroChip[];
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`scene-live ${className}`} data-chips={chips.length}>
      <Scene scene={scene} sizes={sizes} />
      {chips.slice(0, 2).map((chip, i) => (
        <span
          key={chip.title}
          aria-hidden="true"
          className={`scene-chip ${SPOT[i]}`}
          style={{ ["--chip-d" as string]: `${i * (chips.length > 1 ? 5 : 0)}s` }}
        >
          <span className={`hero-chip-icon ${TONE[chip.tone]}`}>
            <UiIcon name={chip.icon} size={20} />
          </span>
          <span>
            <span className="block text-[14px] font-bold leading-[1.25] text-ink">{chip.title}</span>
            <span className="tnum mono mt-0.5 block text-[11px] leading-[1.3] text-soft" dir="ltr">
              {chip.meta}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
