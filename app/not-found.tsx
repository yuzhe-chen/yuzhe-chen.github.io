import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/content";
import { SiteNav } from "@/components/site-nav";
import { Photo } from "@/components/photo";
import { Etym } from "@/components/etym";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Error 404 - ${profile.shortName}`,
};

/** The page for an address that leads nowhere (GitHub Pages serves it as 404.html). */
export default function NotFound() {
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav items={navFromElsewhere} name={profile.shortName} />
      <main>
        <section className="page-head" aria-labelledby="nf-title">
          <div className="wrap">
            {/* the page's one action on the right of the title's line, as everywhere else */}
            <div className="ch-row">
              <h1 id="nf-title" className="t-title">
                Error 404
              </h1>
              <Link className="btn" href="/">
                Go to the home page
              </Link>
            </div>
            <Etym k="error" />
            <p className="t-body">
              There&rsquo;s no page at this address. In Latin, an error is a
              wandering, so you&rsquo;ve only strayed a little.
            </p>
            <div className="divider divider-road">
              <Photo
                name="road"
                alt="A road at dusk under a pale sky, bare trees along one side"
                sizes="(min-width: 1080px) 1032px, 100vw"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
