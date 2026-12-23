import type { Metadata } from "next";
import { profile } from "@/lib/content";
import { projects } from "@/lib/projects";
import { SiteNav } from "@/components/site-nav";
import { Etym } from "@/components/etym";
import { navFromElsewhere } from "@/lib/nav";

export const metadata: Metadata = {
  title: `Credits - ${profile.shortName}`,
  description: `The pictures, words and type on ${profile.name}'s site that other people made.`,
  alternates: { canonical: "/credits/" },
};

/**
 * Everything on the site that someone else made, in one place: the photographs in the
 * project gallery's pictures (from each project's `feature.credits`), the language
 * definitions, the etymologies and the type. Reached from the small link under the home
 * page's last photographs.
 */
export default function CreditsPage() {
  const pictured = projects.filter((p) => p.feature.credits?.length);
  return (
    <>
      <div id="top" aria-hidden />
      <SiteNav items={navFromElsewhere} name={profile.shortName} />
      <main>
        <section className="page-head" aria-labelledby="credits-title">
          <div className="wrap">
            <h1 id="credits-title" className="t-title">
              Credits
            </h1>
            <Etym k="credits" />
            <dl className="credit-list">
              <dt>Gallery pictures</dt>
              <dd>
                {pictured.map((p) => (
                  <p key={p.slug}>
                    {p.title}:{" "}
                    {p.feature.credits!.map((c, k) => (
                      <span key={c.source}>
                        {k > 0 && "; "}
                        <a href={c.source}>{c.what}</a> by {c.author},{" "}
                        {c.licenceUrl ? <a href={c.licenceUrl}>{c.licence}</a> : c.licence}
                      </span>
                    ))}
                    .
                  </p>
                ))}
              </dd>
              <dt>Photographs</dt>
              <dd>
                <p>Every other photograph on this site is {profile.shortName}&rsquo;s own.</p>
              </dd>
              <dt>Language definitions</dt>
              <dd>
                <p>
                  From <a href="https://www.merriam-webster.com/">Merriam-Webster</a>, translated into
                  each language.
                </p>
              </dd>
              <dt>Etymologies</dt>
              <dd>
                <p>
                  Checked against <a href="https://en.wiktionary.org/">Wiktionary</a>, under{" "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
                </p>
              </dd>
              <dt>Type</dt>
              <dd>
                <p>
                  <a href="https://rsms.me/inter/">Inter</a> by Rasmus Andersson,{" "}
                  <a href="https://github.com/productiontype/Newsreader">Newsreader</a> by Production
                  Type and <a href="https://github.com/SorkinType/Pinyon">Pinyon Script</a> by Nicole
                  Fally, all under the{" "}
                  <a href="https://openfontlicense.org/">SIL Open Font License</a>.
                </p>
              </dd>
            </dl>
          </div>
        </section>
      </main>
    </>
  );
}
