import {
  activities,
  awardRecord,
  bio,
  languages,
  links,
  profile,
  venues,
  videos,
  writing,
} from "@/lib/content";
import { SiteNav } from "@/components/site-nav";
import { VideoGrid } from "@/components/video-grid";
import { Img } from "@/components/img";
import { Etym } from "@/components/etym";
import { LanguageList } from "@/components/language-list";
import { Greeting } from "@/components/greeting";
import { Puzzle } from "@/components/puzzle";
import { nav } from "@/lib/nav";
import { projects } from "@/lib/projects";
import { ProjectGallery } from "@/components/project-gallery";
import Link from "next/link";

/**
 * Structured data. The prose on this page tells a reader who Julian is; this
 * tells Google the same thing in the form it actually parses -- a person, a
 * pianist, at this school, with this channel -- so a search for his name can
 * match this page rather than one of the other pianists named Chen.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: ["Julian Chen", "Yuzhe Chen"],
  jobTitle: "Pianist",
  description: profile.metaDescription,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.photoLight ?? "/portrait-light.jpg"}`,
  affiliation: [
    { "@type": "EducationalOrganization", name: "Langley High School" },
    { "@type": "MusicGroup", name: "National Symphony Orchestra" },
  ],
  // The awards carry the competition names people search alongside his.
  award: awardRecord.flatMap((g) =>
    g.items.map((i) => `${i.title} (${g.year})`),
  ),
  knowsLanguage: languages.map((l) => l.name),
  // Ties this page to the channel, so the two reinforce each other.
  sameAs: links.map((l) => l.href),
};

export default async function Home() {
  return (
    <>
      <div id="top" aria-hidden />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteNav items={nav} name={profile.shortName} />

      <main>
        {bio.length > 0 && (
          <section
            id="biography"
            className="ch ch-b ch-first"
            aria-labelledby="biography-h"
          >
            <div className="wrap">
              {/* The title: a greeting that turns over, then the name. Above the
                  heading and the text, which are level with each other. */}
              <Greeting name="Julian" label={profile.name} />
              <div className="bio-grid">
                {/* The left column holds the heading and the portrait, and sticks
                  as one while the biography scrolls past. The portrait takes
                  the width of the column and no more; it does not have to
                  match the height of the text. */}
                <div className="bio-side">
                  <h2 id="biography-h" className="t-title">
                    Biography
                  </h2>
                  <Etym k="biography" />
                  {profile.photoLight && (
                    <figure className="bio-photo">
                      <Img
                        src={profile.photoLight}
                        alt={profile.name}
                        width={640}
                        height={640}
                      />
                    </figure>
                  )}
                </div>
                <div className="bio-copy">
                  {bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activities.length > 0 && (
          <section
            id="activities"
            className="ch"
            aria-labelledby="activities-h"
          >
            {/* The same width as every other section, not the wider one the
                cards used. */}
            <div className="wrap">
              <div className="ch-head">
                <h2 id="activities-h" className="t-title">
                  Activities
                </h2>
                <Etym k="activities" />
              </div>
              <Puzzle
                activities={activities}
                photos={["/hero-bridge", "/hero-houses"]}
              />
              <div className="photo-break">
                <Photo
                  name="peak"
                  alt="A snow-covered peak catching the light above dark hills and spruce forest"
                />
              </div>
            </div>
          </section>
        )}

        {videos.length > 0 && (
          <section
            id="performances"
            className="ch ch-b"
            aria-labelledby="performances-h"
          >
            <div className="wrap">
              <div className="ch-head">
                <div className="ch-row">
                  <h2 id="performances-h" className="t-title">
                    Performances
                  </h2>
                  <Link className="btn" href="/performances/">
                    See all
                    <span className="sr-only"> performances</span>
                  </Link>
                </div>
                <Etym k="performances" />
              </div>
            </div>
            <div className="wrap">
              <VideoGrid videos={videos} />
              <div className="photo-break photo-pair">
                <Photo
                  name="river"
                  alt="A river at sunset, with trees and buildings in silhouette"
                  tall
                />
                <Photo
                  name="road"
                  alt="A road at dusk under a pale sky, bare trees along one side"
                  tall
                />
              </div>
            </div>
          </section>
        )}

        {awardRecord.length > 0 && (
          <section id="honors" className="ch" aria-labelledby="honors-h">
            <div className="wrap">
              <div className="ch-head">
                <h2 id="honors-h" className="t-title">
                  Selected Honors
                </h2>
                <Etym k="honors" />
              </div>
              <ol className="years">
                {awardRecord.map((g) => (
                  <li key={g.year} className="year">
                    <h3 className="year-n">{g.year}</h3>
                    <ul>
                      {g.items.map((item, i) => (
                        <li
                          key={item.title}
                          className={`award${
                            item.kind === "academic" &&
                            g.items[i - 1]?.kind === "music"
                              ? " sep"
                              : ""
                          }`}
                        >
                          {item.title}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
              <div className="photo-break">
                <Photo
                  name="rooftops"
                  alt="Red-roofed houses climbing a hill above a wide river"
                />
              </div>
            </div>
          </section>
        )}

        <section id="projects" className="ch ch-b" aria-labelledby="projects-h">
          <div className="wrap">
            <div className="ch-head">
              <div className="ch-row">
                <h2 id="projects-h" className="t-title">
                  Projects
                </h2>
                <Link className="btn" href="/projects/">
                  All projects
                </Link>
              </div>
              <Etym k="projects" />
            </div>
          </div>
          <ProjectGallery projects={projects} />
          <div className="wrap">
            <div className="photo-break">
              <Photo
                name="coast"
                alt="Green clifftops above a turquoise cove and the open ocean"
              />
            </div>
          </div>
        </section>

        {venues.length > 0 && (
          <section id="venues" className="ch" aria-labelledby="venues-h">
            <div className="wrap">
              <div className="venues">
                <div>
                  <div className="ch-head">
                    <h2 id="venues-h" className="t-title">
                      Venues
                    </h2>
                    <Etym k="venues" />
                  </div>
                  <ul className="rows vrows">
                    {venues.map((v) => (
                      <li key={v.name} className="row vrow">
                        <span className="row-n">{v.name}</span>
                        <span className="row-m">{v.city}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="venues-pic">
                  <Img
                    src="/photos/kennedy-1600.webp"
                    srcSet="/photos/kennedy-800.webp 800w, /photos/kennedy-1600.webp 1600w"
                    sizes="(min-width: 900px) 420px, 100vw"
                    alt="The Kennedy Center across the Potomac under a sky of white clouds"
                    width={1600}
                    height={1200}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        <section
          id="photographs"
          className="ch"
          aria-labelledby="photographs-h"
        >
          <div className="wrap">
            <div className="ch-head">
              <h2 id="photographs-h" className="t-title">
                Photographs
              </h2>
              <Etym k="photographs" />
            </div>
            <div className="shots-grid">
              <Photo
                name="cliffs"
                alt="A town on green clifftops high above the sea"
                wide
              />
              <Photo name="clouds" alt="A grassy ridge above a sea of clouds" />
              <Photo
                name="rotunda"
                alt="A domed rotunda and colonnade reflected in a lagoon, with geese on the water"
              />
              <Photo
                name="wires"
                alt="Power lines against a clear evening sky, trees in silhouette"
              />
              <Photo
                name="gull"
                alt="A gull spreading its wings on a wooden railing at a marina"
              />
            </div>
          </div>
        </section>

        {languages.length > 0 && (
          <section
            id="languages"
            className="ch ch-b"
            aria-labelledby="languages-h"
          >
            <div className="wrap">
              <LanguageList />
              <div className="photo-break">
                <Img
                  src="/hero-canal-1400.webp"
                  alt="A tree-lined canal with moored boats and parked bicycles along the quay"
                  width={1400}
                  height={1050}
                />
              </div>
            </div>
          </section>
        )}

        {writing.length > 0 && (
          <section id="writing" className="ch ch-b" aria-labelledby="writing-h">
            <div className="wrap">
              <h2 id="writing-h" className="t-title">
                Writing
              </h2>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

/**
 * One of his photographs. Between chapters a wide one spans the column and a tall pair sits
 * side by side; in Photographs they are 4:3 tiles, the first (`wide`) across two columns.
 */
function Photo({
  name,
  alt,
  tall,
  wide,
}: {
  name: string;
  alt: string;
  tall?: boolean;
  wide?: boolean;
}) {
  const tile =
    !tall &&
    (wide !== undefined ||
      ["clouds", "rotunda", "wires", "gull"].includes(name));
  return (
    <Img
      src={`/photos/${name}-1600.webp`}
      srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1600.webp 1600w`}
      sizes={
        tall
          ? "(min-width: 1180px) 530px, 50vw"
          : tile && !wide
            ? "(min-width: 1180px) 360px, 50vw"
            : "(min-width: 1180px) 1080px, 100vw"
      }
      alt={alt}
      width={tall ? 1200 : tile ? 1600 : 1600}
      height={tall ? 1600 : tile ? 1200 : 700}
      className={wide ? "shot-wide" : undefined}
    />
  );
}
