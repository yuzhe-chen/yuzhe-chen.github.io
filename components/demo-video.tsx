"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * A project's own video, served from this site (so it plays where YouTube is blocked), with
 * no browser or YouTube controls. Before it starts it shows its poster and one play button.
 * While it plays, a pause button and a thin progress line show only while the pointer is over
 * it, and go away a moment after it stops moving or leaves; on a touch screen a tap shows them.
 */
export function DemoVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);
  const [t, setT] = useState(0);
  const timer = useRef(0);

  const wake = () => {
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 1800);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setStarted(true);
      void v.play();
    } else v.pause();
  };

  const seek = (e: PointerEvent<HTMLDivElement>) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * v.duration;
    wake();
  };

  return (
    <div
      className="demo"
      data-started={started || undefined}
      data-controls={!playing || shown || undefined}
      onPointerMove={wake}
      onPointerLeave={() => playing && setShown(false)}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setStarted(false);
        }}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        aria-label={title}
      />
      {!started ? (
        <button type="button" className="demo-start" onClick={toggle} aria-label={`Play ${title}`}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        </button>
      ) : (
        <div className="demo-bar">
          <button
            type="button"
            className="demo-btn"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M7 4.5v15l13-7.5z" />}
            </svg>
          </button>
          <div className="demo-track" onPointerDown={seek} role="presentation">
            <div className="demo-fill" style={{ transform: `scaleX(${t})` }} />
          </div>
        </div>
      )}
    </div>
  );
}
