"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { StoriesBlock, Story } from "@/content/types";
import { href, type Locale } from "@/lib/i18n";

/**
 * « En situation » : un mur de courts films verticaux, un par métier.
 *
 * Sur le mur, chaque carte est muette : elle joue au survol (ordinateur) ou
 * quand elle est bien à l'écran (téléphone, une seule à la fois), avec la
 * barre de progression d'une story. Un clic ouvre le film dans un lecteur :
 * le son, les sous-titres posés en HTML (nets, calés sur la voix), une barre
 * de lecture, ce que le produit affiche à ce moment-là et le lien vers la page
 * du métier.
 *
 * Les films sont tournés dans 4 langues (français, darija, anglais, espagnol) :
 * la langue est en pastille sur la carte, un filtre les trie, et ceux qui ne
 * sont pas en français sont sous-titrés en français dans le lecteur.
 *
 * Ce sont des mises en scène, pas des témoignages : `stories.note` le dit sous
 * la section, et le lecteur le rappelle.
 */
export function StoryWall({ stories, locale }: { stories: StoriesBlock; locale: Locale }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState<Story | null>(null);
  const [lang, setLang] = useState<string | null>(null);
  const langs = stories.items.map((s) => s.lang).filter((l, i, all) => all.indexOf(l) === i);
  const shown = lang ? stories.items.filter((s) => s.lang === lang) : stories.items;
  const videos = useRef(new Map<string, HTMLVideoElement>());
  const cards = useRef(new Map<string, HTMLElement>());
  const opener = useRef<HTMLElement | null>(null);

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
  }, [lang]);

  // Une seule carte tourne à la fois — et aucune quand le lecteur est ouvert.
  useEffect(() => {
    videos.current.forEach((v, id) => {
      if (id === active && !open) {
        v.muted = true;
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => undefined);
      } else {
        v.pause();
      }
    });
  }, [active, open]);

  const onTime = (id: string) => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    const card = cards.current.get(id);
    if (card && v.duration > 0) card.style.setProperty("--p", (v.currentTime / v.duration).toFixed(3));
  };

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  return (
    <div>
      {langs.length > 1 && (
        <div className="story-langs" role="group" aria-label={stories.kicker}>
          <button type="button" className="story-lang" aria-pressed={lang === null} onClick={() => setLang(null)}>
            {stories.all}
            <span className="tnum">{stories.items.length}</span>
          </button>
          {langs.map((l) => (
            <button key={l} type="button" className="story-lang" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l}
              <span className="tnum">{stories.items.filter((s) => s.lang === l).length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="story-wall -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-3 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:justify-center lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {shown.map((s) => (
          <li key={s.id} className="story-item w-[72%] max-w-[320px] shrink-0 snap-center sm:w-[44%] lg:w-[calc((100%-72px)/4)] lg:max-w-none">
            <button
              type="button"
              ref={(el) => {
                if (el) cards.current.set(s.id, el);
                else cards.current.delete(s.id);
              }}
              data-story={s.id}
              className="story-card group block w-full cursor-pointer border-0 p-0 text-start"
              aria-label={`${stories.play} — ${s.role} : ${s.title}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive((a) => (a === s.id ? null : a))}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(s);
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
                aria-hidden="true"
                tabIndex={-1}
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
              <span className="absolute start-4 top-6 max-w-[62%] truncate rounded-full bg-white/[0.18] px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md">
                {s.place}
              </span>
              <span className="story-lang-badge">{s.lang}</span>
              <span className="story-play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
                </svg>
              </span>
            </button>
            <p className="mt-4 text-[13px] font-semibold text-action-deep">{s.role}</p>
            <p className="mt-1 text-balance text-[21px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">{s.title}</p>
          </li>
        ))}
      </ul>
      <p className="mt-9 text-center text-[13px] leading-[1.5] text-soft">{stories.note}</p>

      {open && <StoryPlayer story={open} stories={stories} locale={locale} onClose={close} />}
    </div>
  );
}

const fmt = (t: number) => {
  const s = Math.max(0, Math.floor(t));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Le lecteur : le film avec le son, ses sous-titres, sa barre de lecture et la sortie vers la page du métier. */
function StoryPlayer({
  story,
  stories,
  locale,
  onClose,
}: {
  story: Story;
  stories: StoriesBlock;
  locale: Locale;
  onClose: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(story.duration);

  // Ouverture : on verrouille la page, on donne le focus, on lance le film avec le son.
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    const v = video.current;
    if (v) {
      v.muted = false;
      const p = v.play();
      if (p && typeof p.catch === "function") {
        // Son refusé sans geste (rare ici, le clic vient d'avoir lieu) : on joue muet.
        p.catch(() => {
          v.muted = true;
          setMuted(true);
          v.play().catch(() => undefined);
        });
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Horloge fine pendant la lecture : les sous-titres suivent la voix au dixième de seconde.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v) setTime(v.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };
  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = Number(e.target.value);
    setTime(v.currentTime);
  };

  const cue = story.captions.find((c) => time >= c.from && time < c.to);
  const progress = duration > 0 ? Math.min(1, time / duration) : 0;

  return (
    <div
      className="story-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${story.role} — ${story.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="story-sheet">
        <div className="story-stage" data-caption={story.captionStyle}>
          <video
            ref={video}
            playsInline
            preload="auto"
            poster={story.poster}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || story.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onClick={toggle}
            className="loop-video"
          >
            <source src={story.mp4} type="video/mp4" />
            {story.webm && <source src={story.webm} type="video/webm" />}
          </video>

          <button ref={closeBtn} type="button" onClick={onClose} aria-label={stories.close} className="story-close">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>

          {!playing && (
            <button type="button" onClick={toggle} aria-label={stories.play} className="story-big-play">
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
              </svg>
            </button>
          )}

          {/* Les sous-titres : en HTML, donc nets à toutes les tailles. */}
          <p className="story-caption" aria-live="off">
            {cue && <span key={cue.from}>{cue.text}</span>}
          </p>
        </div>

        <div className="story-panel">
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggle} aria-label={playing ? stories.pause : stories.play} className="story-ctl">
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
                </svg>
              )}
            </button>
            <input
              type="range"
              min={0}
              max={duration || story.duration}
              step={0.05}
              value={time}
              onChange={seek}
              aria-label={stories.seek}
              className="story-range"
              style={{ "--p": progress } as React.CSSProperties}
            />
            <span className="tnum mono shrink-0 text-[11.5px] text-soft" dir="ltr">
              {fmt(time)} / {fmt(duration || story.duration)}
            </span>
            <button
              type="button"
              onClick={() => {
                const v = video.current;
                if (!v) return;
                v.muted = !v.muted;
                setMuted(v.muted);
              }}
              aria-pressed={!muted}
              aria-label={muted ? stories.soundOn : stories.soundOff}
              className="story-ctl"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" fillOpacity="0.2" />
                {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />}
              </svg>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
            <div className="min-w-[62%] flex-1">
              <p className="text-[12.5px] font-semibold text-action-deep">
                {story.role}
                <span className="font-medium text-soft">
                  {" · "}
                  {story.lang}
                  {story.lang !== "Français" && `, ${stories.subtitled}`}
                </span>
              </p>
              <p className="mt-0.5 text-balance text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">{story.title}</p>
            </div>
            <Link href={href(locale, story.href)} className="btn btn-sm btn-dark shrink-0" onClick={onClose}>
              {story.linkLabel}
            </Link>
          </div>

          {/* Ce que le produit affiche à ce moment-là. */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-action-tint px-3.5 py-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime text-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 12.5 4 4 8-9" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="mono block text-[10.5px] tracking-[0.04em] text-soft">{story.proof.label}</span>
              <span className="block text-[14px] font-bold leading-[1.3] text-ink">{story.proof.value}</span>
            </span>
          </div>
          <p className="mt-3 text-[11.5px] leading-[1.45] text-faint">{stories.note}</p>
        </div>
      </div>
    </div>
  );
}
