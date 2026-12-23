"use client";

import { useState } from "react";
import { etymologies, trails } from "@/lib/etymology";

/**
 * The line, or lines, of etymology under a section heading: one per word in it. Pressing a
 * line opens the word's journey under it, from its oldest form to English, step by step.
 */
export function Etym({ k }: { k: keyof typeof etymologies }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="etym">
      {etymologies[k].map((parts, n) => {
        const here = open === n;
        const trail = trails[k][n];
        return (
          <div key={n}>
            <button
              type="button"
              className="etym-line etym-btn"
              aria-expanded={here}
              aria-controls={`trail-${k}-${n}`}
              onClick={() => setOpen(here ? null : n)}
            >
              {parts.map((p, i) => (typeof p === "string" ? p : <em key={i}>{p.t}</em>))}
            </button>
            <div id={`trail-${k}-${n}`} className="trail-wrap" data-open={here || undefined} inert={!here}>
              <ol className="trail" aria-label="How the word came to English">
                {trail.map((s, i) => (
                  <li key={i} className="step">
                    <span className="step-lang">{s.lang}</span>
                    <em className="step-word">{s.word}</em>
                    {s.gloss && <span className="step-gloss">“{s.gloss}”</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        );
      })}
    </div>
  );
}
