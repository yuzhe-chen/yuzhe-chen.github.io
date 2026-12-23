import type { Metadata } from "next";
import { allPerformances, profile } from "@/lib/content";
import { SiteNav } from "@/components/site-nav";
import { Photo } from "@/components/photo";
import { Etym } from "@/components/etym";
import { StreamGrid } from "@/components/stream-grid";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Performances - ${profile.shortName}`,
  description: `Piano performances by ${profile.name}.`,
  alternates: { canonical: "/performances/" },
};

/**
 * Every performance. Played from this site's own address, not YouTube, so the page
 * works in China too: nothing on it loads from another host.
 */
export default function PerformancesPage() {
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav
        items={navFromElsewhere}
        name={profile.shortName}
        current="performances"
      />
      <main>
        <section className="page-head" aria-labelledby="performances-title">
          <div className="wrap">
            <h1 id="performances-title" className="t-title">
              Performances
            </h1>
            <Etym k="performances" />
          </div>
        </section>
        <section
          className="ch"
          style={{ paddingTop: 0 }}
          aria-labelledby="performances-title"
        >
          <div className="wrap">
            <StreamGrid streams={allPerformances} />
            {/* five of his photographs to close the page, in a loose collage */}
            <div className="collage">
              <Photo
                name="river"
                alt="A river at sunset, with trees and buildings in silhouette"
                sizes="(min-width: 900px) 420px, 100vw"
              />
              <Photo
                name="rooftops"
                alt="Red-roofed houses climbing a hill above a wide river"
                sizes="(min-width: 900px) 360px, 50vw"
              />
              <Photo
                name="gull"
                alt="A gull spreading its wings on a wooden railing at a marina"
                sizes="(min-width: 900px) 260px, 50vw"
              />
              <Photo
                name="kennedy"
                alt="The Kennedy Center across the Potomac under a sky of white clouds"
                sizes="(min-width: 900px) 360px, 50vw"
              />
              <Photo
                name="wires"
                alt="Power lines against a clear evening sky, trees in silhouette"
                sizes="(min-width: 900px) 260px, 50vw"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
