import { markFor } from "@/lib/projects";

/**
 * A project's name as its own site writes it, in the site's own colours on a light page and in
 * white on a dark one (the theme picks; see .wm in globals.css). `onPhoto` is always white, for
 * the gallery cards. The name itself is the alt text.
 */
export function Wordmark({ slug, title, onPhoto = false }: { slug: string; title: string; onPhoto?: boolean }) {
  const m = markFor(slug);
  /* eslint-disable @next/next/no-img-element -- small SVG wordmarks */
  if (onPhoto) return <img className="wm" src={m.photo} alt={title} />;
  return (
    <>
      <img className="wm wm-light" src={m.light} alt={title} />
      <img className="wm wm-dark" src={m.dark} alt="" aria-hidden />
    </>
  );
  /* eslint-enable @next/next/no-img-element */
}
