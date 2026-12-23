"use client";

import { useEffect, useRef } from "react";
import { LoopVideo } from "@/components/loop-video";
import type { Scene } from "@/content/scenes";

/**
 * Une scène peinte qui bouge.
 *
 * `loop` : la boucle commune du site (LoopVideo), avec son image animée de
 * secours. `once` : la scène joue une fois quand elle est bien à l'écran,
 * s'arrête sur sa dernière image, et se rejoue quand la souris revient dessus.
 * Tant que rien n'a joué — lecture refusée, mouvement réduit, vidéo absente —
 * c'est l'affiche qui reste : la scène est toujours là, immobile.
 */
export function SceneClip({
  scene,
  className = "",
  hoverScope,
}: {
  scene: Scene;
  className?: string;
  /** Sélecteur d'un parent dont le survol rejoue aussi la scène (la carte entière, par exemple). */
  hoverScope?: string;
}) {
  const clip = scene.clip;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || clip?.mode !== "once") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    let played = false;

    const start = () => {
      try {
        v.currentTime = 0;
      } catch {
        /* pas encore de données : la lecture partira du début de toute façon */
      }
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => undefined);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !played && document.visibilityState === "visible") {
          played = true;
          start();
        } else if (!entry.isIntersecting && !v.paused) {
          v.pause();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(v);

    const replay = (e: Event) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      if (v.paused || v.ended) start();
    };
    const host = (hoverScope && v.closest<HTMLElement>(hoverScope)) || v;
    host.addEventListener("pointerenter", replay);
    return () => {
      io.disconnect();
      host.removeEventListener("pointerenter", replay);
    };
  }, [clip?.mode, hoverScope]);

  if (!clip) return null;
  const box = `block h-auto w-full ${className}`;
  const ratio = { aspectRatio: `${scene.width} / ${scene.height}` };

  if (clip.mode === "loop" && clip.animAvif && clip.animWebp) {
    return (
      <div style={ratio}>
        <LoopVideo
          mp4={clip.mp4}
          poster={scene.src}
          animAvif={clip.animAvif}
          animWebp={clip.animWebp}
          label={scene.alt}
          preload="none"
          className={box}
        />
      </div>
    );
  }

  return (
    <video
      ref={ref}
      className={`loop-video ${box}`}
      style={ratio}
      muted
      playsInline
      preload="none"
      poster={scene.src}
      aria-label={scene.alt}
      disablePictureInPicture
      disableRemotePlayback
    >
      <source src={clip.mp4} type="video/mp4" />
    </video>
  );
}
