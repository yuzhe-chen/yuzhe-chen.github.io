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
      <SiteNav items={navFromElsewhere} name={profile.shortName} current="performances" />
      <main>
        <section className="page-head" aria-labelledby="performances-title">
          <div className="wrap page-head-in">
            <div>
            <h1 id="performances-title" className="t-title">
              Performances
            </h1>
            <Etym k="performances" />
            </div>
            <div className="page-head-pic">
              <Photo name="river" alt="A river at sunset, with trees and buildings in silhouette" sizes="(min-width: 900px) 420px, 0px" />
            </div>
          </div>
        </section>
        <section className="ch" style={{ paddingTop: 0 }} aria-labelledby="performances-title">
          <div className="wrap">
            <StreamGrid streams={allPerformances} />
          </div>
        </section>
      </main>
    </>
  );
}
