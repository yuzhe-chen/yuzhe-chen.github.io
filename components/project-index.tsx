"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

/**
 * The Projects page's list of projects, floating in the left margin on a wide screen. The
 * one being read is marked by a soft highlight that glides to it, as the top bar's does; a
 * name scrolls to its project, every time it is pressed. The same row is marked `is-focus`,
 * so it shows its screenshot instead of its picture.
 */
export function ProjectIndex({ items }: { items: { slug: string; title: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.slug ?? "");
  const listRef = useRef<HTMLUListElement>(null);
  const placed = useRef(false);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id.replace("project-", ""), e.isIntersecting);
        const first = items.find((i) => seen.get(i.slug));
        if (first) setCurrent(first.slug);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(`project-${i.slug}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const ul = listRef.current;
    const hl = ul?.querySelector<HTMLElement>(".idx-hl");
    const a = ul?.querySelector<HTMLElement>(`a[data-slug="${current}"]`);
    // the row being read shows its screenshot, the others their pictures (globals.css)
    document.querySelectorAll(".work-row").forEach((row) => row.classList.toggle("is-focus", row.id === `project-${current}`));
    if (!ul || !hl || !a) return;
    if (!placed.current) {
      hl.style.transition = "none";
      requestAnimationFrame(() => (hl.style.transition = ""));
      placed.current = true;
    }
    // measured against the list itself, not offsetTop, which a list item's pop-in animation
    // would make relative to the item instead
    const r = a.getBoundingClientRect();
    hl.style.top = `${r.top - ul.getBoundingClientRect().top}px`;
    hl.style.height = `${r.height}px`;
  }, [current]);

  const jump = (e: MouseEvent, slug: string) => {
    const el = document.getElementById(`project-${slug}`);
    if (!el) return;
    e.preventDefault();
    if (location.hash !== `#project-${slug}`) history.pushState(null, "", `#project-${slug}`);
    el.scrollIntoView();
  };

  return (
    <nav className="work-index" aria-label="Projects on this page">
      <ul ref={listRef}>
        <li className="idx-hl" aria-hidden />
        {items.map((i, k) => (
          <li key={i.slug} style={{ ["--i" as string]: k }}>
            <a
              href={`#project-${i.slug}`}
              data-slug={i.slug}
              aria-current={current === i.slug ? "true" : undefined}
              onClick={(e) => jump(e, i.slug)}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
