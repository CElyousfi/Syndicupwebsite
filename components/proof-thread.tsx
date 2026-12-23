"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Le fil de la preuve : un trait vertical qui se tire au milieu des 4 briques
 * à mesure qu'on défile, et allume une pastille numérotée à chaque brique
 * atteinte. Il dit en image ce que dit le chapô : chaque brique alimente la
 * suivante.
 *
 * À poser en premier enfant du conteneur des rangées (qui doit être
 * `relative`). Le fil mesure les rangées lui-même ; il ne s'affiche que
 * lorsque texte et visuel sont côte à côte (deux colonnes), jamais sur
 * téléphone. Sans JavaScript ou en mouvement réduit, il n'apparaît pas.
 */
export function ProofThread({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<number[]>([]);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let centers: number[] = [];
    const measure = () => {
      const rows = Array.from(host.children).filter((c) => c !== el) as HTMLElement[];
      const first = rows[0];
      const a = first?.children[0] as HTMLElement | undefined;
      const b = first?.children[1] as HTMLElement | undefined;
      // Deux colonnes seulement si le texte et le visuel partagent la même ligne.
      const sideBySide = !!a && !!b && Math.abs(a.offsetTop - b.offsetTop) < a.offsetHeight / 2;
      if (!sideBySide) {
        el.removeAttribute("data-on");
        return;
      }
      el.setAttribute("data-on", "");
      centers = rows.map((r) => r.offsetTop + r.offsetHeight / 2);
      setNodes((prev) => (prev.length === centers.length && prev.every((v, i) => Math.abs(v - (centers[i] ?? 0)) < 1) ? prev : centers));
      update();
    };

    let ticking = false;
    const update = () => {
      const r = host.getBoundingClientRect();
      const tip = Math.min(r.height, Math.max(0, window.innerHeight * 0.58 - r.top));
      el.style.setProperty("--thread", r.height > 0 ? (tip / r.height).toFixed(4) : "0");
      el.style.setProperty("--thread-y", `${tip.toFixed(1)}px`);
      el.style.setProperty("--thread-tip", tip > 0 && tip < r.height ? "1" : "0");
      el.querySelectorAll<HTMLElement>(".thread-node").forEach((n, i) => {
        if (tip >= (centers[i] ?? Infinity)) n.setAttribute("data-on", "");
        else n.removeAttribute("data-on");
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [count]);

  // Les pastilles viennent d'être posées : on relit la position du fil.
  useEffect(() => {
    if (nodes.length > 0) window.dispatchEvent(new Event("scroll"));
  }, [nodes]);

  return (
    <div ref={ref} aria-hidden="true" className="thread">
      <span className="thread-track" />
      <span className="thread-fill" />
      {nodes.map((top, i) => (
        <span key={i} className="thread-node" style={{ top }}>
          {String(i + 1).padStart(2, "0")}
        </span>
      ))}
      <span className="thread-tip" />
    </div>
  );
}
