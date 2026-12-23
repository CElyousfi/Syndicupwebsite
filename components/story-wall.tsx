"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { StoriesBlock } from "@/content/types";
import { href, type Locale } from "@/lib/i18n";

/**
 * « En situation » : un mur de courtes vidéos verticales, une par métier.
 *
 * Chaque carte joue sa vidéo en silence — au survol sur ordinateur, dès
 * qu'elle est bien à l'écran sur téléphone (une seule à la fois) — avec la
 * barre de progression d'une story. Un bouton rend le son de la carte et le
 * coupe sur les autres. Par-dessus la vidéo, en HTML : le métier, la phrase,
 * et ce que le produit affiche à ce moment-là — net et lisible quelle que
 * soit la vidéo.
 *
 * Si le navigateur refuse la lecture automatique (iPhone en économie
 * d'énergie), la carte garde son affiche et montre un bouton lecture : un
 * toucher lance alors la vidéo, ce que le navigateur autorise toujours.
 *
 * Ce sont des mises en scène, pas des témoignages : `stories.note` le dit
 * sous la section.
 */
export function StoryWall({ stories, locale }: { stories: StoriesBlock; locale: Locale }) {
  const [active, setActive] = useState<string | null>(null);
  const [sound, setSound] = useState<string | null>(null);
  const [blocked, setBlocked] = useState(false);
  const videos = useRef(new Map<string, HTMLVideoElement>());
  const cards = useRef(new Map<string, HTMLElement>());

  // Téléphone et tablette : la carte la plus à l'écran joue, les autres s'arrêtent.
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set((e.target as HTMLElement).dataset.story ?? "", e.intersectionRatio);
        let best: string | null = null;
        let max = 0.6;
        ratios.forEach((r, id) => {
          if (r > max) {
            max = r;
            best = id;
          }
        });
        setActive(best);
      },
      { threshold: [0, 0.3, 0.6, 0.8, 1] },
    );
    cards.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Une seule vidéo tourne : celle de la carte active.
  useEffect(() => {
    videos.current.forEach((v, id) => {
      if (id === active) {
        v.muted = sound !== id;
        const p = v.play();
        if (p && typeof p.catch === "function") {
          p.catch((err: unknown) => {
            if (err instanceof DOMException && err.name === "NotAllowedError") setBlocked(true);
          });
        }
      } else {
        v.pause();
        v.muted = true;
      }
    });
  }, [active, sound]);

  const onTime = (id: string) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    const card = cards.current.get(id);
    if (card && v.duration > 0) card.style.setProperty("--p", (v.currentTime / v.duration).toFixed(3));
  };

  return (
    <div>
      <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-3 [scrollbar-width:none] lg:mx-0 lg:grid lg:snap-none lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden" data-reveal-children>
        {stories.items.map((s) => {
          const playing = active === s.id;
          const audible = sound === s.id && playing;
          return (
            <li key={s.id} className="w-[72%] max-w-[320px] shrink-0 snap-center sm:w-[44%] lg:w-auto lg:max-w-none">
              <article
                ref={(el) => {
                  if (el) cards.current.set(s.id, el);
                  else cards.current.delete(s.id);
                }}
                data-story={s.id}
                className="story-card"
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setActive((a) => (a === s.id ? null : a));
                  setSound((x) => (x === s.id ? null : x));
                }}
              >
                <video
                  ref={(el) => {
                    if (el) videos.current.set(s.id, el);
                    else videos.current.delete(s.id);
                  }}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={s.poster}
                  aria-label={`${s.role} — ${s.line}`}
                  disablePictureInPicture
                  disableRemotePlayback
                  onTimeUpdate={onTime(s.id)}
                  className="loop-video"
                >
                  <source src={s.mp4} type="video/mp4" />
                  {s.webm && <source src={s.webm} type="video/webm" />}
                </video>
                <span className="story-shade" />
                <span className="story-bar" aria-hidden="true">
                  <span />
                </span>

                {/* En haut : le métier, et le son. */}
                <div className="absolute inset-x-4 top-6 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/[0.16] px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
                    {s.role}
                  </span>
                  <button
                    type="button"
                    aria-pressed={audible}
                    aria-label={audible ? stories.soundOff : stories.soundOn}
                    onClick={() => {
                      setActive(s.id);
                      setSound((x) => (x === s.id ? null : s.id));
                    }}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white/[0.16] text-white backdrop-blur-md transition-colors hover:bg-white/[0.3]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" fillOpacity="0.2" />
                      {audible ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
                    </svg>
                  </button>
                </div>

                {/* Lecture refusée par le navigateur : un toucher la lance. */}
                {blocked && !playing && (
                  <button
                    type="button"
                    aria-label={stories.play}
                    onClick={() => setActive(s.id)}
                    className="absolute start-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-white/90 text-ink shadow-[var(--shadow-pop)] rtl:translate-x-1/2"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
                    </svg>
                  </button>
                )}

                {/* En bas : la phrase, puis ce que le produit affiche. */}
                <div className="absolute inset-x-4 bottom-4">
                  <p className="text-balance text-[19px] font-bold leading-[1.22] text-white [text-shadow:0_1px_18px_rgb(0_0_0_/_0.45)]">
                    {s.line}
                  </p>
                  <Link
                    href={href(locale, s.href)}
                    className="mt-3.5 flex items-center gap-3 rounded-2xl bg-white/95 px-3.5 py-3 shadow-[var(--shadow-float)] transition-colors hover:bg-white"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
                      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 12.5 4 4 8-9" />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="mono block truncate text-[10.5px] tracking-[0.04em] text-soft">{s.proof.label}</span>
                      <span className="block truncate text-[14px] font-bold leading-[1.25] text-ink">{s.proof.value}</span>
                    </span>
                    <span className="sr-only">{s.linkLabel}</span>
                    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true" className="shrink-0 text-action-deep rtl:-scale-x-100">
                      <path d="M3.125 10h13.75M11.25 4.375 16.875 10l-5.625 5.625" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center text-[13px] leading-[1.5] text-soft">{stories.note}</p>
    </div>
  );
}
