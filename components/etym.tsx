"use client";

import { useEffect, useRef, useState } from "react";
import { etymologies, trails } from "@/lib/etymology";

/**
 * The line, or lines, of etymology under a section heading: one per word in it. Pressing a
 * line pops up a bubble with the word's journey to English, step by step. It stays until
 * the reader clicks elsewhere, presses Escape or scrolls on, and then floats away.
 */
export function Etym({ k }: { k: keyof typeof etymologies }) {
  const [open, setOpen] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen((o) => {
      if (o !== null) setLeaving(o);
      return null;
    });
  };

  useEffect(() => {
    if (open === null) return;
    const from = window.scrollY;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) close();
    };
    const onScroll = () => Math.abs(window.scrollY - from) > 160 && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div className="etym" ref={box}>
      {etymologies[k].map((parts, n) => {
        const here = open === n;
        const shown = here || leaving === n;
        return (
          <div key={n} className="etym-item">
            <button
              type="button"
              className="etym-line etym-btn"
              aria-expanded={here}
              aria-controls={`trail-${k}-${n}`}
              onClick={() => (here ? close() : (setLeaving(null), setOpen(n)))}
            >
              {parts.map((p, i) => (typeof p === "string" ? p : <em key={i}>{p.t}</em>))}
            </button>
            {shown && (
              <div
                id={`trail-${k}-${n}`}
                className={`etym-pop${here ? "" : " is-out"}`}
                onAnimationEnd={() => !here && setLeaving(null)}
              >
                <ol className="trail" aria-label="How the word came to English">
                  {trails[k][n].map((s, i) => (
                    <li key={i} className="step">
                      <span className="step-lang">{s.lang}</span>
                      <em className="step-word">{s.word}</em>
                      {s.gloss && <span className="step-gloss">“{s.gloss}”</span>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
