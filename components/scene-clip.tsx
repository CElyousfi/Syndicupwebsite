import { LoopVideo } from "@/components/loop-video";
import type { Scene } from "@/content/scenes";

/**
 * Une scène peinte qui bouge : une boucle muette, sans couture (la dernière
 * image est la première), qui tourne tant qu'elle est à l'écran. Si le
 * navigateur refuse la lecture automatique, LoopVideo passe à l'image animée ;
 * en mouvement réduit, l'affiche reste, immobile.
 */
export function SceneClip({ scene, className = "" }: { scene: Scene; className?: string }) {
  const clip = scene.clip;
  if (!clip) return null;
  return (
    <div style={{ aspectRatio: `${scene.width} / ${scene.height}` }}>
      <LoopVideo
        mp4={clip.mp4}
        poster={scene.src}
        animAvif={clip.animAvif}
        animWebp={clip.animWebp}
        label={scene.alt}
        preload="none"
        className={`block h-auto w-full ${className}`}
      />
    </div>
  );
}
