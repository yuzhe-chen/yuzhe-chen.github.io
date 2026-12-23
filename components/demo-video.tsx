"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/* The few parts of YouTube's IFrame API this uses. */
type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    o: {
      videoId: string;
      playerVars: Record<string, number | string>;
      events: { onReady?: () => void; onStateChange?: (e: { data: number }) => void };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<YTNamespace> | null = null;
const loadApi = () =>
  (api ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT as YTNamespace);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  }));

/**
 * A project's video, played by YouTube (so each play counts as a view there) but with none of
 * YouTube's own buttons: before it starts, its poster and one play button; while it plays, a
 * clear layer over the player takes the pointer, so YouTube never shows its bars, and our
 * pause button and a thin progress line show only while the pointer moves over it.
 */
export function DemoVideo({ id, poster, title }: { id: string; poster: string; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  // the poster stays up until the video is actually moving, so YouTube's loading never shows
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [t, setT] = useState(0);
  const timer = useRef(0);

  const wake = () => {
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), 1800);
  };

  useEffect(() => {
    if (!playing) return;
    const tick = window.setInterval(() => {
      const p = player.current;
      if (p) setT(p.getCurrentTime() / (p.getDuration() || 1));
    }, 250);
    return () => window.clearInterval(tick);
  }, [playing]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      player.current?.destroy();
    },
    [],
  );

  const start = async () => {
    setStarted(true);
    const YT = await loadApi();
    if (!host.current) return;
    if (player.current) return player.current.playVideo();
    const el = document.createElement("div");
    host.current.appendChild(el);
    player.current = new YT.Player(el, {
      videoId: id,
      playerVars: { autoplay: 1, controls: 0, rel: 0, modestbranding: 1, iv_load_policy: 3, playsinline: 1, disablekb: 1, fs: 0 },
      events: {
        onStateChange: (e) => {
          // 1 playing, 2 paused, 0 ended
          if (e.data === 1) {
            setPlaying(true);
            setReady(true);
            wake();
          } else if (e.data === 2) setPlaying(false);
          else if (e.data === 0) {
            setPlaying(false);
            setStarted(false);
            setReady(false);
            setT(0);
          }
        },
      },
    });
  };

  const toggle = () => {
    if (!player.current) return void start();
    if (playing) player.current.pauseVideo();
    else player.current.playVideo();
  };

  const seek = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const p = player.current;
    if (!p) return;
    const r = e.currentTarget.getBoundingClientRect();
    p.seekTo(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (p.getDuration() || 0), true);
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
      <div className="demo-player" ref={host} />
      {/* takes the pointer so YouTube's own controls never appear */}
      <div className="demo-cover" onClick={toggle} aria-hidden />
      {!ready && (
        // eslint-disable-next-line @next/next/no-img-element -- the poster, until it plays
        <img className="demo-poster" src={poster} alt="" />
      )}
      {!started ? (
        <button type="button" className="demo-start" onClick={toggle} aria-label={`Play ${title}`}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M7 4.5v15l13-7.5z" />
          </svg>
        </button>
      ) : (
        <div className="demo-bar">
          <button type="button" className="demo-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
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
