import Image from "next/image";
import { driftStyle } from "@/components/art-drift";
import { SceneClip } from "@/components/scene-clip";
import type { Scene as SceneData } from "@/content/scenes";

/**
 * Une scène illustrée du produit, dans l'un de ses deux habillages :
 *
 * - `frameless` — posée à même la page, bords nets et coins arrondis : une
 *   image qui se lit comme une carte, jamais comme un dégradé.
 * - `boxed` — dans un panneau arrondi de la couleur exacte du fond de
 *   l'image (#f4f3ef) : la scène semble posée sur une tuile teintée. C'est
 *   le rendu à l'intérieur des cartes, blanches ou sombres.
 *
 * La taille vient de la scène elle-même. Une scène qui a son `clip` (les
 * scènes peintes) s'anime : voir components/scene-clip.tsx. Une peinture
 * fixe (`still`) se pose de la même façon, et un lent travelling la fait
 * respirer (components/art-drift.ts).
 */
export function Scene({
  scene,
  variant = "frameless",
  sizes = "(max-width: 768px) 100vw, 640px",
  priority = false,
  aspect,
  className = "",
}: {
  scene: SceneData;
  variant?: "frameless" | "boxed";
  sizes?: string;
  priority?: boolean;
  /** Cadre imposé (ex. "16 / 10") : l'image y tient entière, centrée — pour aligner des cartes. */
  aspect?: string;
  className?: string;
}) {
  if (scene.clip) {
    // Les scènes peintes se fondent dans le blanc : pas de coins, pas de cadre.
    return (
      <div
        className={`scene-painted ${aspect ? "scene-fit" : ""} ${className}`}
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        <SceneClip scene={scene} />
      </div>
    );
  }
  if (scene.still) {
    return (
      <div
        className={`scene-painted scene-still ${aspect ? "scene-fit" : ""} ${className}`}
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        <div style={{ aspectRatio: `${scene.width} / ${scene.height}` }}>
          <Image
            src={scene.src}
            alt={scene.alt}
            width={scene.width}
            height={scene.height}
            sizes={sizes}
            quality={95}
            priority={priority}
            draggable={false}
            className="art-drift select-none"
            style={driftStyle(scene.src)}
          />
        </div>
      </div>
    );
  }
  if (aspect) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`} style={{ aspectRatio: aspect }}>
        <Image
          src={scene.src}
          alt={scene.alt}
          fill
          sizes={sizes}
          quality={95}
          priority={priority}
          unoptimized={scene.src.endsWith(".svg")}
          draggable={false}
          className="object-contain select-none"
        />
      </div>
    );
  }
  const img = (
    <Image
      src={scene.src}
      alt={scene.alt}
      width={scene.width}
      height={scene.height}
      sizes={sizes}
      quality={95}
      priority={priority}
      unoptimized={scene.src.endsWith(".svg")}
      draggable={false}
      className="h-auto w-full select-none"
    />
  );
  if (variant === "boxed") {
    return (
      <div className={`overflow-hidden rounded-2xl bg-[#f4f3ef] ${className}`}>
        {img}
      </div>
    );
  }
  return <div className={`overflow-hidden rounded-2xl ${className}`}>{img}</div>;
}
