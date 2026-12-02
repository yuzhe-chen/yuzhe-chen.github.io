import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectCard } from "@/components/project-parts";
import { SiteNav } from "@/components/site-nav";
import { LocalNav } from "@/components/local-nav";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Learning Tools - ${profile.shortName}`,
  description: "Tools by Yuzhe Chen for learning Latin and modern languages, reading Roman history, writing music and planning a school week.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav items={navFromElsewhere} name={profile.shortName} current="projects" />
      <LocalNav
        title="Learning Tools"
        anchors={[
          { href: "#gallery", label: "Gallery" },
          { href: "#all", label: "All tools" },
        ]}
      />

      <main>
        <section className="hero" aria-labelledby="projects-title" style={{ paddingBottom: "var(--sp-5)" }}>
          <div className="wrap">
            <h1 id="projects-title" className="t-hero reveal" style={{ ["--d" as string]: "80ms" }}>
              Learning Tools
            </h1>
            <p className="t-lead reveal" style={{ ["--d" as string]: "160ms" }}>
              For reading Latin, learning six modern languages, exploring Roman history, writing music and getting through the school week.
            </p>
          </div>
        </section>

        <section id="gallery" className="ch ch-b" style={{ paddingBlock: "var(--sp-5)" }} aria-label="Project gallery">
          <ProjectGallery projects={projects} />
        </section>

        <section id="all" className="ch" aria-labelledby="all-h">
          <div className="wrap-wide">
            <div className="ch-head reveal">
              <h2 id="all-h" className="t-h2">
                Everything
              </h2>
            </div>
            <ul className="pgrid">
              {projects.map((p) => (
                <ProjectCard key={p.slug} p={p} />
              ))}
            </ul>
          </div>
        </section>
      </main>

    </>
  );
}
