"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The home page's performances as a journey: one thin line that runs from the first video to
 * the one beside it, curves down the outside to the one underneath, runs back across, and so
 * on, like a road through them. It lies behind the videos, so it shows only in the gap between
 * them and in the curves outside them, never across a title. It draws itself as the section
 * scrolls into view, and stays drawn; under reduced motion it is simply there.
 */
export function Journey({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = box.current;
    const path = line.current;
    if (!el || !path) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let length = 0;
    let shown = 0;

    const draw = () => {
      if (!length) return;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // nothing until the first videos are well in view, all of it once the last ones are
      const p = still ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / Math.max(1, r.height)));
      shown = Math.max(shown, p);
      path.style.strokeDashoffset = String(length * (1 - shown));
    };

    const build = () => {
      const o = el.getBoundingClientRect();
      const pics = [...el.querySelectorAll<HTMLElement>(".vid")].map((v) => {
        const r = v.getBoundingClientRect();
        return { l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2, top: r.top };
      });
      if (pics.length < 2) return path.setAttribute("d", "");
      // the videos by rows, each row in the order the line travels: left to right, then
      // right to left, and so on
      const rows: (typeof pics)[] = [];
      for (const p of pics) {
        const last = rows[rows.length - 1];
        if (last && Math.abs(last[0].top - p.top) < 4) last.push(p);
        else rows.push([p]);
      }
      // how far a curve may swing outside the videos: into the page margin, never past it
      const room = Math.min(o.left, innerWidth - o.right);
      const bulge = Math.max(12, Math.min(44, room - 8));
      let d = "";
      let x = 0;
      let y = 0;
      rows.forEach((row, ri) => {
        const ltr = ri % 2 === 0 || row.length === 1;
        const seq = ltr ? row : [...row].reverse();
        seq.forEach((p, k) => {
          const cx = (p.l + p.r) / 2;
          if (!d) {
            d = `M ${cx} ${p.y}`;
          } else if (k === 0) {
            // down to the video underneath, swinging out past the side the line came to
            const right = row.length === 1 ? false : !ltr;
            const edge = right ? Math.max(x, p.r) : Math.min(x, p.l);
            const out = right ? edge + bulge : edge - bulge;
            d += ` L ${edge} ${y} C ${out} ${y} ${out} ${p.y} ${edge} ${p.y} L ${cx} ${p.y}`;
          } else {
            d += ` L ${cx} ${p.y}`;
          }
          x = right(p, ltr, seq, k);
          y = p.y;
        });
      });
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      draw();
    };

    // where the line leaves this video for the next row: its far side in the row's direction
    function right(p: { l: number; r: number }, ltr: boolean, seq: unknown[], k: number) {
      if (k < seq.length - 1) return (p.l + p.r) / 2;
      return ltr ? p.r : p.l;
    }

    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", build);
    return () => {
      ro.disconnect();
      removeEventListener("scroll", draw);
      removeEventListener("resize", build);
    };
  }, []);

  return (
    <div className="journey" ref={box}>
      <svg className="journey-line" aria-hidden focusable="false">
        <path ref={line} />
      </svg>
      {children}
    </div>
  );
}
