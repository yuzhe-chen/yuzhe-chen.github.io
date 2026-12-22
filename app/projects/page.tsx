import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";
import { tintsFor } from "@/lib/tints";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectCard } from "@/components/project-parts";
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
        anchors={[
          { href: "#gallery", label: "Gallery" },
          { href: "#all", label: "All projects" },
        ]}
      />

      <main>
        <section className="page-head" aria-labelledby="projects-title">
          <div className="wrap">
            <h1 id="projects-title" className="t-hero reveal" style={{ ["--d" as string]: "80ms" }}>
              Projects
            </h1>
            <Etym k="projects" />
            <p className="t-lead reveal" style={{ ["--d" as string]: "160ms" }}>
              Sites for reading Latin, learning seven modern languages, exploring Roman history, writing music and planning the school week.
            </p>
          </div>
        </section>

        <section id="gallery" className="ch ch-b" style={{ paddingBlock: "var(--sp-5)" }} aria-label="Project gallery">
          <ProjectGallery projects={projects} tints={tints} />
        </section>

        <section id="all" className="ch" aria-labelledby="all-h">
          <div className="wrap-wide">
            <div className="ch-head reveal">
              <h2 id="all-h" className="t-h2">
                All projects
              </h2>
            </div>
            <ul className="pgrid">
              {projects.map((p) => (
                <ProjectCard key={p.slug} p={p} tint={tints[p.slug]} />
              ))}
            </ul>
          </div>
        </section>
      </main>

    </>
  );
}
