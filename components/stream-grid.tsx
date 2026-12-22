"use client";

import { useEffect, useRef, useState } from "react";
import type Hls from "hls.js";

type Stream = { id: string; repo: string; title: string; detail: string };

/**
 * Every performance, two across, like the home page's VideoGrid, but played from this
 * site's own address (HLS streams in the performances-1 and -2 repos) instead of YouTube,
 * so the page works where YouTube is blocked. Each tile is its poster until pressed;
 * only one plays at a time. Safari plays HLS itself; other browsers get hls.js, loaded
 * on the first press.
 */
export function StreamGrid({ streams }: { streams: Stream[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="vgrid">
      {streams.map((s, i) => {
        const dir = `${s.repo}${s.id}/`;
        return (
          <li key={s.id}>
            <div className="reveal-scale" style={{ ["--d" as string]: `${(i % 2) * 80}ms` }}>
              {playing === s.id ? (
                <Player src={`${dir}index.m3u8`} poster={`${dir}poster.jpg`} title={s.title} />
              ) : (
                <button
                  type="button"
                  className="vid"
                  onClick={() => setPlaying(s.id)}
                  aria-label={`Play ${s.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- a poster beside its stream */}
                  <img src={`${dir}poster.jpg`} alt="" loading="lazy" decoding="async" />
                  <span className="vid-play" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 4.5v15l13-7.5z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
            <p className="vid-title">{s.title}</p>
            <p className="vid-detail">{s.detail}</p>
          </li>
        );
      })}
    </ul>
  );
}

function Player({ src, poster, title }: { src: string; poster: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let hls: Hls | null = null;
    let gone = false;
    const start = () => video.play().catch(() => {});
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      start();
    } else {
      import("hls.js").then(({ default: H }) => {
        if (gone || !H.isSupported()) return;
        hls = new H({ capLevelToPlayerSize: true });
        hls.loadSource(src);
        hls.attachMedia(video);
        start();
      });
    }
    return () => {
      gone = true;
      hls?.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return <video ref={ref} className="vid vid-stream" poster={poster} controls playsInline title={title} />;
}
