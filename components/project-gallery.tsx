"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { Img } from "@/components/img";

const AUTOPLAY_MS = 5200;

/** Where a card sits relative to the centered one, wrapping around. */
function position(i: number, active: number, n: number): "0" | "-1" | "1" | "far" {
  let d = (((i - active) % n) + n) % n;
  if (d > n / 2) d -= n;
  if (d === 0) return "0";
  if (d === -1) return "-1";
  if (d === 1) return "1";
  return "far";
}

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/**
 * The floating wheel: the current project centered and large, the one before
 * and the one after showing at either side, turning on its own until it is
 * paused, hovered or focused. Clicking a side card brings it to the middle;
 * the whole middle card opens its project's page.
 */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  const drag = useRef<{ x: number } | null>(null);
  const router = useRouter();
  const moved = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), [n]);

  useEffect(() => {
    if (paused || hover || reduced || n < 2) return;
    const t = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [paused, hover, reduced, go, n]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  return (
    <section
      className="wheel"
      aria-roledescription="carousel"
      aria-label="Projects, use the left and right arrow keys"
      tabIndex={0}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={onKeyDown}
    >
      <div
        className="wheel-stage"
        style={{ touchAction: "pan-y" }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX };
          moved.current = false;
        }}
        onPointerUp={(e) => {
          const s = drag.current;
          drag.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 48) {
            moved.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        {projects.map((p, i) => {
          const pos = position(i, active, n);
          const here = pos === "0";
          return (
            <article
              key={p.slug}
              className="wheel-card"
              data-pos={pos}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${p.title}`}
              aria-hidden={!here}
              onClick={() => {
                if (moved.current) {
                  moved.current = false;
                  return;
                }
                if (here) router.push(`/projects/${p.slug}/`);
                else if (pos !== "far") setActive(i);
              }}
            >
              {/* the project's own picture, and its current screenshot over it on hover */}
              <div className="wheel-img">
                <Img
                  src={`/projects/feature/${p.feature.name}-1600.webp`}
                  srcSet={`/projects/feature/${p.feature.name}-800.webp 800w, /projects/feature/${p.feature.name}-1600.webp 1600w`}
                  sizes="(min-width: 1080px) 1032px, 100vw"
                  alt={here ? p.feature.alt : ""}
                  width={1600}
                  height={900}
                  loading={i < 3 ? "eager" : "lazy"}
                />
                <Img
                  className="wheel-shot"
                  src={p.shots[0].src}
                  alt=""
                  width={1280}
                  height={800}
                  loading="lazy"
                />
              </div>
              <div className="wheel-name">
                <h3 className="t-title">
                  {p.wordmark ? (
                    // eslint-disable-next-line @next/next/no-img-element -- the project's own wordmark
                    <img className="wheel-mark" src={p.wordmark} alt={p.title} />
                  ) : (
                    p.title
                  )}
                </h3>
                {/* folded away until the card is pointed at, so the name sits on the bottom edge
                    and rises to make room for the line */}
                <div className="wheel-more">
                  <p className="wheel-blurb">{p.tagline}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="wheel-go">
        <Link className="btn" href={`/projects/${projects[active].slug}/`}>
          Read more<span className="sr-only"> about {projects[active].title}</span>
        </Link>
      </div>

      <div className="wheel-ctl no-print">
        <div className="ctl-pill">
          <button type="button" className="ibtn" aria-label="Previous project" onClick={() => go(-1)}>
            <Chevron dir="l" />
          </button>
          <ul className="dots">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <button
                  type="button"
                  className="dot"
                  aria-label={`Show ${p.title}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => setActive(i)}
                />
              </li>
            ))}
          </ul>
          <button type="button" className="ibtn" aria-label="Next project" onClick={() => go(1)}>
            <Chevron dir="r" />
          </button>
        </div>
        {!reduced && (
          <button
            type="button"
            className="ibtn ctl-pill"
            style={{ width: 44, height: 44 }}
            aria-label={paused ? "Start rotating" : "Pause rotating"}
            aria-pressed={paused}
            onClick={() => setPaused((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden style={{ width: 16, height: 16 }}>
              {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
            </svg>
          </button>
        )}
      </div>
      <p className="sr-only" aria-live={paused || hover ? "polite" : "off"}>
        {projects[active].title}
      </p>
    </section>
  );
}
