"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

/**
 * The Projects page's list of projects: a panel floating in the left margin on a wide
 * screen, each project's own icon with its name beside it on hover. The one being read is
 * marked by a soft highlight that glides to it, as the top bar's does; an icon scrolls to
 * its project, every time it is pressed.
 */
export function ProjectIndex({ items }: { items: { slug: string; title: string; icon: string }[] }) {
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
    if (!ul || !hl || !a) return;
    if (!placed.current) {
      hl.style.transition = "none";
      requestAnimationFrame(() => (hl.style.transition = ""));
      placed.current = true;
    }
    hl.style.top = `${a.offsetTop}px`;
    hl.style.height = `${a.offsetHeight}px`;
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
        {items.map((i) => (
          <li key={i.slug}>
            <a
              href={`#project-${i.slug}`}
              data-slug={i.slug}
              aria-current={current === i.slug ? "true" : undefined}
              onClick={(e) => jump(e, i.slug)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={i.icon} alt="" width={24} height={24} />
              <span className="idx-name">{i.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
