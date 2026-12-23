import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";
import { tintsFor } from "@/lib/tints";
import { WorkRow } from "@/components/project-parts";
import { ProjectIndex } from "@/components/project-index";
import { SiteNav } from "@/components/site-nav";
import { Photo } from "@/components/photo";
import { Etym } from "@/components/etym";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Projects - ${profile.shortName}`,
  description:
    "Projects by Yuzhe Chen: sites for reading Latin, learning modern languages, exploring Roman history, writing music and planning the school week.",
  alternates: { canonical: "/projects/" },
};

export default async function ProjectsPage() {
  const tints = await tintsFor(projects);
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav
        items={navFromElsewhere}
        name={profile.shortName}
        current="projects"
      />

      <main>
        <section className="page-head" aria-labelledby="projects-title">
          <div className="wrap">
            <h1 id="projects-title" className="t-title">
              Projects
            </h1>
            <Etym k="projects" />
          </div>
        </section>

        <section
          className="ch"
          style={{ paddingTop: 0 }}
          aria-labelledby="projects-title"
        >
          <div className="wrap">
            <ProjectIndex
              items={projects.map((p) => ({ slug: p.slug, title: p.title }))}
            />
            <ul className="work">
              {projects.map((p) => (
                <WorkRow key={p.slug} p={p} tint={tints[p.slug]} />
              ))}
            </ul>
            <div className="divider">
              <Photo
                name="rotunda"
                alt="A domed rotunda and colonnade reflected in a lagoon, with geese on the water"
                sizes="(min-width: 1080px) 1032px, 100vw"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
