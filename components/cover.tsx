import Image from "next/image";
import { driftStyle, isArt } from "@/components/art-drift";
import { SceneClip } from "@/components/scene-clip";
import { sceneBySrc } from "@/content/scenes";

/**
 * Une image qui remplit son cadre (le parent est `relative`, avec sa hauteur).
 * Si le chemin est l'affiche d'une scène peinte, c'est la scène qui tourne en
 * boucle à sa place ; une peinture fixe dérive lentement dans son cadre ;
 * sinon l'image reste une image.
 */
export function Cover({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 600px",
  position,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  /** Point d'ancrage du recadrage (object-position). */
  position?: string;
  priority?: boolean;
  className?: string;
}) {
  const scene = sceneBySrc(src);
  if (scene?.clip) {
    return (
      <div
        className={`scene-cover absolute inset-0 ${className}`}
        style={position ? { ["--cover-at" as string]: position } : undefined}
      >
        <SceneClip scene={{ ...scene, alt }} />
      </div>
    );
  }
  if (isArt(src)) {
    return (
      <div
        className={`scene-cover absolute inset-0 ${className}`}
        style={position ? { ["--cover-at" as string]: position } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={95}
          priority={priority}
          draggable={false}
          className="art-drift art-cover"
          style={driftStyle(src)}
        />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={95}
      priority={priority}
      draggable={false}
      className={`object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
