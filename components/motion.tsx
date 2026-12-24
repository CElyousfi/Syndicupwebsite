"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Le mouvement du site, en un seul endroit.
 *
 * Rien n'est caché tant que ce composant n'a pas tourné : sans JavaScript, ou
 * si quoi que ce soit échoue ici, toute la page reste visible telle qu'elle
 * sort du serveur. Une fois monté, il :
 *
 * 1. fait apparaître les blocs au défilement (titres de section, cartes, et
 *    tout élément marqué `data-reveal`), avec un léger décalage entre voisins ;
 * 2. prévient les éléments marqués `data-watch` quand ils arrivent à l'écran
 *    (`data-shown`), pour que le CSS lance leur propre animation ;
 * 3. fait monter les chiffres marqués `data-count` ;
 * 4. suit la souris : halo sur les cartes, inclinaison des visuels
 *    (`data-tilt`), boutons aimantés (`data-magnetic`) ;
 * 5. tient la barre de progression de lecture et les parallaxes
 *    (`data-parallax`).
 *
 * Ce qui est déjà à l'écran à l'arrivée n'est jamais masqué (pas de
 * clignotement). En mouvement réduit, rien de tout cela ne démarre.
 */

const REVEAL = [".section-head > *", ".card", ".card-dark", "[data-reveal]", "[data-reveal-children] > *"].join(",");
const SCOPE = "#contenu, [data-motion-scope]";
const SKIP = "[data-no-reveal], .marquee, .ticker";
const EASE = (t: number) => 1 - Math.pow(1 - t, 3);

/** « 9,90 », « 184 320 », « 12/12 », « 1,5 % » : on anime le premier nombre, le reste ne bouge pas. */
function countUp(el: HTMLElement) {
  const original = el.textContent ?? "";
  const m = original.match(/^(\D*)(\d[\d\s\u00a0\u202f]*\d|\d)(?:([.,])(\d+))?([\s\S]*)$/);
  if (!m) return;
  const [, prefix = "", intRaw = "", sep = "", decRaw = "", suffix = ""] = m;
  const group = intRaw.match(/[\s\u00a0\u202f]/)?.[0] ?? "";
  const target = Number(`${intRaw.replace(/[\s\u00a0\u202f]/g, "")}.${decRaw || "0"}`);
  if (!Number.isFinite(target) || target === 0) return;
  const decimals = decRaw.length;
  const format = (v: number) => {
    const fixed = v.toFixed(decimals);
    const [i = "0", d] = fixed.split(".");
    const int = group ? i.replace(/\B(?=(\d{3})+(?!\d))/g, group) : i;
    return `${prefix}${int}${d ? `${sep}${d}` : ""}${suffix}`;
  };
  const duration = 1200;
  let start = 0;
  const step = (now: number) => {
    if (!start) start = now;
    const t = Math.min(1, (now - start) / duration);
    el.textContent = t < 1 ? format(target * EASE(t)) : original;
    if (t < 1) requestAnimationFrame(step);
  };
  el.textContent = format(0);
  requestAnimationFrame(step);
}

export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const html = document.documentElement;
    const timers: number[] = [];

    /* ── 1 · Apparition au défilement ─────────────────────────────────── */
    const show = (el: HTMLElement) => {
      el.setAttribute("data-rv-in", "");
      el.setAttribute("data-shown", "");
      const delay = Number.parseFloat(el.style.getPropertyValue("--rv-d")) || 0;
      // Une fois posé, l'élément reprend ses propres transitions (survol, etc.).
      timers.push(
        window.setTimeout(() => {
          el.setAttribute("data-rv", "seen");
          el.removeAttribute("data-rv-in");
          el.style.removeProperty("--rv-d");
        }, 950 + delay),
      );
    };
    // Rails horizontaux (villes, vidéos sur téléphone) : les cartes hors écran
    // sur le côté arrivent avec le rail, pas une à une au glissement du doigt.
    const rails = new Map<Element, HTMLElement[]>();
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal.unobserve(entry.target);
          const cards = rails.get(entry.target);
          if (cards) cards.forEach(show);
          else show(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );

    /* ── 2 · Éléments qui lancent leur propre animation, et chiffres ──── */
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          watch.unobserve(el);
          el.setAttribute("data-shown", "");
          if (el.hasAttribute("data-count")) countUp(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 },
    );

    const scan = () => {
      const vh = window.innerHeight;
      const groups = new Map<Element, number>();
      document.querySelectorAll<HTMLElement>(SCOPE).forEach((scope) => {
        scope.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
          if (el.hasAttribute("data-rv") || el.closest(SKIP)) return;
          // Un bloc déjà en attente d'apparition emporte son contenu avec lui.
          if (el.parentElement?.closest('[data-rv]:not([data-rv="seen"])')) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          if (r.top < vh * 0.94) {
            el.setAttribute("data-rv", "seen");
            el.setAttribute("data-shown", "");
            return;
          }
          const parent = el.parentElement ?? scope;
          const i = groups.get(parent) ?? 0;
          groups.set(parent, i + 1);
          el.style.setProperty("--rv-d", `${Math.min(i, 5) * 85}ms`);
          el.setAttribute("data-rv", el.getAttribute("data-reveal") || "up");
          if (parent.scrollWidth > parent.clientWidth + 8) {
            const cards = rails.get(parent) ?? [];
            cards.push(el);
            rails.set(parent, cards);
            reveal.observe(parent);
          } else {
            reveal.observe(el);
          }
        });
        scope.querySelectorAll<HTMLElement>("[data-watch], [data-count]").forEach((el) => {
          if (el.hasAttribute("data-shown") || el.hasAttribute("data-watching")) return;
          el.setAttribute("data-watching", "");
          watch.observe(el);
        });
      });
      // Seulement maintenant : les états « avant animation » du CSS s'appliquent.
      html.setAttribute("data-motion", "on");
    };
    // Deux images d'attente : après une navigation, le nouveau contenu est en place.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(scan);
    });

    /* ── 3 · Défilement : barre de lecture et parallaxes ─────────────── */
    let ticking = false;
    const parallax = () => Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let layers = parallax();
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = html.scrollHeight - window.innerHeight;
        html.style.setProperty("--scroll", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
        const vh = window.innerHeight;
        for (const el of layers) {
          const host = el.parentElement ?? el;
          const r = host.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const factor = Number(el.dataset.parallax) || 0.12;
          const offset = (r.top + r.height / 2 - vh / 2) * -factor;
          el.style.setProperty("--py", `${offset.toFixed(1)}px`);
        }
      });
    };
    timers.push(
      window.setTimeout(() => {
        layers = parallax();
        onScroll();
      }, 60),
    );
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    /* ── 4 · Souris : halo des cartes, inclinaison, boutons aimantés ──── */
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let tilted: HTMLElement | null = null;
    let pulled: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    const applyPointer = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target as Element | null;
      if (!target || typeof target.closest !== "function") return;

      const spot = target.closest<HTMLElement>(".card-lift, [data-spot]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        spot.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      }

      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== tilt) {
        tilted.style.removeProperty("--tx");
        tilted.style.removeProperty("--ty");
        tilted.removeAttribute("data-tilting");
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        tilt.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        tilt.setAttribute("data-tilting", "");
      }
      tilted = tilt;

      const magnet = target.closest<HTMLElement>("[data-magnetic]");
      if (pulled && pulled !== magnet) pulled.style.removeProperty("translate");
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        magnet.style.setProperty("translate", `${dx.toFixed(1)}px ${dy.toFixed(1)}px`);
      }
      pulled = magnet;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(applyPointer);
    };
    const onLeave = () => {
      if (tilted) {
        tilted.style.removeProperty("--tx");
        tilted.style.removeProperty("--ty");
        tilted.removeAttribute("data-tilting");
        tilted = null;
      }
      if (pulled) {
        pulled.style.removeProperty("translate");
        pulled = null;
      }
    };
    if (fine) {
      document.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      if (frame) cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
      reveal.disconnect();
      watch.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      // Ce qui attendait encore son apparition redevient simplement visible ; le
      // prochain passage (page suivante) le reprendra s'il est sous l'écran.
      document.querySelectorAll<HTMLElement>('[data-rv]:not([data-rv="seen"])').forEach((el) => {
        el.removeAttribute("data-rv");
        el.removeAttribute("data-rv-in");
        el.style.removeProperty("--rv-d");
      });
      document.querySelectorAll("[data-watching]").forEach((el) => el.removeAttribute("data-watching"));
    };
  }, [pathname]);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <span />
    </div>
  );
}
