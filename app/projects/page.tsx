import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";
import { tintsFor } from "@/lib/tints";
import { WorkRow } from "@/components/project-parts";
import { SiteNav } from "@/components/site-nav";
import { LocalNav } from "@/components/local-nav";
import { Etym } from "@/components/etym";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Projects - ${profile.shortName}`,
  description: "Projects by Yuzhe Chen: sites for reading Latin, learning modern languages, exploring Roman history, writing music and planning the school week.",
  alternates: { canonical: "/projects/" },
};

export default async function ProjectsPage() {
  const tints = await tintsFor(projects);
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav items={navFromElsewhere} name={profile.shortName} current="projects" />
      <LocalNav
        title="Projects"
        anchors={projects.map((p) => ({ href: `#project-${p.slug}`, label: p.title }))}
      />

      <main>
        <section className="page-head" aria-labelledby="projects-title">
          <div className="wrap">
            <h1 id="projects-title" className="t-hero">
              Projects
            </h1>
            <Etym k="projects" />
            <p className="t-lead">
              Sites for reading Latin, learning seven modern languages, exploring Roman history, writing music and planning the school week.
            </p>
          </div>
        </section>

        <section className="ch" style={{ paddingTop: 0 }} aria-labelledby="projects-title">
          <div className="wrap">
            <ul className="work">
              {projects.map((p) => (
                <WorkRow key={p.slug} p={p} tint={tints[p.slug]} />
              ))}
            </ul>
          </div>
        </section>
      </main>

    </>
  );
}
