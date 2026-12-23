import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/content";
import { SiteNav } from "@/components/site-nav";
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
            <h1 id="nf-title" className="t-title">
              Error 404
            </h1>
            <Etym k="error" />
            <p className="t-body">
              There&rsquo;s no page at this address. In Latin, an error is a wandering, so you&rsquo;ve only strayed a little.
            </p>
            <p  style={{ marginTop: "var(--sp-4)" }}>
              <Link className="btn" href="/">
                Go to the home page
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
