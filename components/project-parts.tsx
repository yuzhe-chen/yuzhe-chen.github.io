import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/projects";
import type { Tint } from "@/lib/tints";
import { Img } from "@/components/img";

/** A card's colours from its screenshot (lib/tints.ts); without one it keeps the plain card colour. */
export const tintProps = (t: Tint | null | undefined) =>
  t ? { "data-ink": t.ink, style: { ["--tint" as string]: t.bg } as CSSProperties } : {};

/** One project's card on the Projects page. The whole card opens its page. */
export function ProjectCard({ p, tint }: { p: Project; tint?: Tint | null }) {
  const site = p.links[0];
  return (
    <li id={`project-${p.slug}`} className="pcard reveal" {...tintProps(tint)}>
      <div className="pcard-img fade-img">
        <Img src={p.shots[0].src} alt={p.shots[0].alt} width={1280} height={800} />
      </div>
      <div className="pcard-body">
        <div className="pcard-top">
          <h3 className="t-h3">
            <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
          </h3>
          {p.status !== "Live" && <span className="status">{p.status}</span>}
        </div>
        <p>{p.summary}</p>
        <p>{p.does}</p>
        {p.stat && (
          <p>
            <span className="stat-box">{p.stat}</span>
          </p>
        )}
        <div className="cta-row">
          {site && (
            <a className="btn btn-sm" href={site.href} target="_blank" rel="noopener noreferrer">
              {site.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
