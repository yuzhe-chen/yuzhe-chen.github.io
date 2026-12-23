import type { Metadata } from "next";
import { profile } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectBySlug, projects } from "@/lib/projects";
import { SiteNav } from "@/components/site-nav";
import { Img } from "@/components/img";
import { OneVideo } from "@/components/video-grid";
import { DemoVideo } from "@/components/demo-video";
import { navFromElsewhere } from "@/lib/nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} - ${profile.shortName}`,
    description: p.does,
    alternates: { canonical: `/projects/${p.slug}/` },
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-09-05" to "Sep 5, 2026", with no time zone involved. */
function when(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const site = p.links[0];
  // Screens two across, so always an even number: all of them, or all but the first (which
  // also shows over the picture at the top), whichever is even.
  const shots = p.shots.length % 2 === 0 ? p.shots : p.shots.slice(1);

  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav items={navFromElsewhere} name={profile.shortName} current="projects" />

      <main>
        <section className="pp-hero" aria-labelledby="pp-title">
          <div className="wrap">
            {/* the title with its one action on the right of its line, as every section's is */}
            <div className="ch-row">
              <h1 id="pp-title" className="t-title">
                {p.title}
              </h1>
              {site && (
                <a className="btn" href={site.href} target="_blank" rel="noopener noreferrer">
                  {site.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
            <p className="t-body">
              {p.tagline}
            </p>
            {p.status !== "Live" && <p className="muted">{p.status}</p>}
            {/* the project's own picture, and its current screenshot over it on hover */}
            <div className="pp-shot">
              <Img
                src={`/projects/feature/${p.feature.name}-1600.webp`}
                srcSet={`/projects/feature/${p.feature.name}-800.webp 800w, /projects/feature/${p.feature.name}-1600.webp 1600w`}
                sizes="(min-width: 1080px) 1032px, 100vw"
                alt={p.feature.alt}
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
              />
              <Img className="pp-shot-over" src={p.shots[0].src} alt="" width={1280} height={800} />
            </div>
          </div>
        </section>

        <section id="overview" className="ch ch-b" aria-label="Overview">
          <div className="wrap" style={{ display: "grid", gap: "var(--chapter)" }}>
            <div className="split">
              <h2 className="t-title">Why</h2>
              <div className="big-p">
                {p.story.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <div className="split">
              <h2 className="t-title">What it does</h2>
              <div >
                {p.features.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {p.timeline.length > 0 && (
          <section id="history" className="ch" aria-labelledby="history-h">
            <div className="wrap">
              <div className="split">
                <h2 id="history-h" className="t-title">
                  History
                </h2>
                <ol className="tl">
                  {p.timeline.map((t) => (
                    <li key={t.date + t.label}>
                      <time dateTime={t.date}>{when(t.date)}</time>
                      <p>{t.label}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {(p.video || p.demo) && (
          <section id="video" className="ch ch-b" aria-labelledby="video-h">
            <div className="wrap">
              <div className="split">
                <h2 id="video-h" className="t-title">
                  Video
                </h2>
                <div >
                  {p.demo ? (
                    <DemoVideo src={p.demo.src} poster={p.demo.poster} title={p.demo.title} />
                  ) : (
                    p.video && <OneVideo video={p.video} />
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        <section id="screens" className="ch" aria-labelledby="screens-h">
          <div className="wrap">
            <div className="ch-head">
              <h2 id="screens-h" className="t-title">
                Screens
              </h2>
            </div>
            <ul className="shots">
              {shots.map((s, n) => (
                <li key={s.src} >
                  <figure>
                    <Img src={s.src} alt={s.alt} width={1280} height={800} loading={n < 2 ? "eager" : "lazy"} />
                  </figure>
                </li>
              ))}
            </ul>
            {p.feature.credits && (
              <p className="credits t-small">
                {p.feature.credits.map((c, k) => (
                  <span key={c.source}>
                    {k > 0 && "; "}
                    <a href={c.source}>{c.what}</a> by {c.author},{" "}
                    {c.licenceUrl ? <a href={c.licenceUrl}>{c.licence}</a> : c.licence}
                  </span>
                ))}
                .
              </p>
            )}
          </div>
        </section>

        <section id="next" className="ch" aria-labelledby="next-h">
          <div className="wrap">
            <div className="split">
              <h2 id="next-h" className="t-title">
                Next
              </h2>
              <ul className="nextlist">
                {p.next.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="ch ch-b" style={{ paddingBlock: "var(--sp-6)" }} aria-label="More projects">
          <div className="wrap pager">
            <Link href={`/projects/${prev.slug}/`}>
              <span className="t-small muted">Previous</span>
              <span className="t-title" style={{ display: "block", marginTop: 4 }}>
                {prev.title}
              </span>
            </Link>
            <Link href={`/projects/${next.slug}/`}>
              <span className="t-small muted">Next</span>
              <span className="t-title" style={{ display: "block", marginTop: 4 }}>
                {next.title}
              </span>
            </Link>
          </div>
        </section>
      </main>

    </>
  );
}
