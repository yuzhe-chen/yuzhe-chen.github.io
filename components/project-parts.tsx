import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";
import type { Tint } from "@/lib/tints";
import { Img } from "@/components/img";
import { Wordmark } from "@/components/wordmark";

/** A card's colours from its screenshot (lib/tints.ts); without one it keeps the plain card colour. */
export const tintProps = (t: Tint | null | undefined) =>
  t ? { "data-ink": t.ink, style: { ["--tint" as string]: t.bg } as CSSProperties } : {};

/**
 * One project on the Projects page: its name, its line and two ways in on the left; on
 * the right its screenshot centred in a panel of its own colour, which opens its page too.
 */
export function WorkRow({ p, tint }: { p: Project; tint?: Tint | null }) {
  const site = p.links[0];
  const page = `/projects/${p.slug}/`;
  return (
    <li id={`project-${p.slug}`} className="work-row">
      <div className="work-text">
        <h2 className="t-title">
          <Link href={page}>
            <Wordmark slug={p.slug} title={p.title} />
          </Link>
        </h2>
        <p className="work-line">{p.tagline}</p>
        <div className="cta-row">
          <Link className="btn" href={page}>
            Read more<span className="sr-only"> about {p.title}</span>
          </Link>
          {site && (
            <a className="tlink" href={site.href} target="_blank" rel="noopener noreferrer">
              {site.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
      {/* the current screenshot in a panel of its own colour */}
      <Link className="work-pic" href={page} tabIndex={-1} aria-hidden {...tintProps(tint)}>
        <Img src={p.shots[0].src} alt="" width={1280} height={800} loading="lazy" />
      </Link>
    </li>
  );
}
