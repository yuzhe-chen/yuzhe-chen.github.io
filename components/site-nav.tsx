"use client";

import Link from "next/link";
import { SIG_PATHS, SIG_VIEWBOX } from "@/lib/signature";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { links } from "@/lib/content";
import type { NavItem } from "@/lib/nav";
import { SearchButton, SearchOverlay } from "@/components/site-search";

/*
 * The theme lives outside React: data-theme on <html> (set before first paint
 * by the script in the layout) and localStorage. The toggle reads it from
 * there, so the right icon is chosen by CSS on the very first paint.
 */
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};
const readTheme = () =>
  document.documentElement.getAttribute("data-theme") ?? "system";
const readThemeOnServer = () => "system";

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, readThemeOnServer);
  const flip = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const attr = root.getAttribute("data-theme");
    const isDark =
      attr === "dark" ||
      (attr === null &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = isDark ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Private browsing: the toggle still works for this visit.
      }
      listeners.forEach((l) => l());
    };
    // The wash: the new theme opens as a circle from this button. Browsers without page
    // transitions, and visitors who ask for less motion, get the switch at once.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("startViewTransition" in document)) {
      apply();
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(apply);
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };
  const goingTo = theme === "dark" ? "Light mode" : "Dark mode";
  return (
    <button
      type="button"
      className="ibtn"
      onClick={flip}
      title={goingTo}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* A moon in light (the disc with a shadow across it), a sun in dark (the shadow
          gone, the disc smaller, the rays out). The styles turn one into the other. */}
      <svg viewBox="0 0 24 24" aria-hidden>
        <mask id="tt-mask">
          <rect width="24" height="24" fill="white" />
          <circle className="tt-shadow" cx="17.5" cy="6.5" r="6.5" fill="black" />
        </mask>
        <circle className="tt-disc" cx="12" cy="12" r="8" fill="currentColor" mask="url(#tt-mask)" />
        <path
          className="tt-rays"
          d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/**
 * The global bar. `items` are the tabs; on the home page the ones without an
 * href scroll to their section and the topmost visible section is marked.
 */
export function SiteNav({
  items,
  name,
  current,
}: {
  items: NavItem[];
  name: string;
  /** The tab that is the current page (for pages other than the home page). */
  current?: string;
}) {
  const [active, setActive] = useState<string | null>(current ?? null);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLUListElement>(null);
  // Where the highlight is, kept across changes of the current section, so a change made
  // by scrolling glides like one made by pointing.
  const hlAt = useRef<{ shown: boolean; l: number }>({ shown: false, l: 0 });

  /* The highlight: one soft shape that follows the pointer along the tabs and goes back
     to the current tab when the pointer leaves. It moves edge by edge: the edge in front
     leaves first and the one behind catches up, and it squeezes a little in flight, so
     it reads as something being pulled rather than slid. Placed from each tab's own box. */
  useEffect(() => {
    const ul = linksRef.current;
    const hl = ul?.querySelector<HTMLElement>(".bar-hl");
    if (!ul || !hl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = hlAt.current;
    let settle = 0;
    const tab = (id: string | null) =>
      id ? ul.querySelector<HTMLElement>(`a[data-id="${id}"]`) : null;
    const moveTo = (a: HTMLElement | null) => {
      if (!a || ul.offsetParent === null) {
        hl.style.opacity = "0";
        at.shown = false;
        return;
      }
      const l = a.offsetLeft;
      const r = ul.clientWidth - (l + a.offsetWidth);
      if (!at.shown || still) {
        hl.style.transition = "none";
      } else if (l !== at.l) {
        const right = l > at.l;
        const lead = "0.22s", lag = "0.4s";
        hl.style.transition = [
          `left ${right ? lag : lead} var(--ease-spring)`,
          `right ${right ? lead : lag} var(--ease-spring)`,
          "transform 0.3s var(--ease-spring)",
          "opacity 0.2s var(--ease)",
        ].join(", ");
        hl.dataset.moving = "";
        clearTimeout(settle);
        settle = window.setTimeout(() => delete hl.dataset.moving, 160);
      }
      hl.style.left = `${l}px`;
      hl.style.right = `${r}px`;
      hl.style.opacity = "1";
      at.l = l;
      at.shown = true;
    };
    moveTo(tab(active));
    const over = (e: PointerEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("a[data-id]");
      if (a) moveTo(a);
    };
    const leave = () => moveTo(tab(active));
    const resize = () => {
      at.shown = false;
      moveTo(tab(active));
    };
    ul.addEventListener("pointerover", over);
    ul.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      ul.removeEventListener("pointerover", over);
      ul.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
      clearTimeout(settle);
    };
  }, [active]);

  useEffect(() => {
    if (current) return;
    // each tab's own section and any it also stands for, in page order
    const tabs = items.filter((i) => !i.href);
    const owner = new Map<string, string>();
    for (const t of tabs) for (const id of [t.id, ...(t.also ?? [])]) owner.set(id, t.id);
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        const first = [...owner.keys()].find((id) => seen.get(id));
        setActive(first ? owner.get(first)! : null);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    owner.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items, current]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const hrefOf = (i: NavItem) => i.href ?? `#${i.id}`;

  /* A tab for a section on this page scrolls there every time. Left to the router, a
     second click on the same tab does nothing, because the address already ends in it. */
  const jump = (e: MouseEvent, i: NavItem) => {
    setOpen(false);
    if (i.href) return;
    const el = document.getElementById(i.id);
    if (!el) return;
    e.preventDefault();
    if (location.hash !== `#${i.id}`) history.pushState(null, "", `#${i.id}`);
    requestAnimationFrame(() => el.scrollIntoView());
  };
  const yt = links[0];

  return (
    <>
      <header className="bar no-print">
        <div className="bar-in">
          <Link href="/" className="bar-name" onClick={() => setOpen(false)}>
            <span className="bar-name-text">{name}</span>
            {/* on hover the name gives way to the same name in calligraphy, written once
                from left to right */}
            <svg className="sig" viewBox={SIG_VIEWBOX} aria-hidden focusable="false">
              {SIG_PATHS.map((d, k) => (
                <path key={k} d={d} />
              ))}
            </svg>
          </Link>
          <nav aria-label="Sections">
            <ul className="bar-links" ref={linksRef}>
              <li className="bar-hl" aria-hidden />
              {items.map((i) => (
                <li key={i.id}>
                  <Link
                    href={hrefOf(i)}
                    data-id={i.id}
                    aria-current={active === i.id ? "true" : undefined}
                    onClick={(e) => jump(e, i)}
                  >
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="bar-icons">
            <SearchButton />
            {yt && (
              <a
                className="ibtn"
                href={yt.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel (opens in a new tab)"
                title="YouTube"
              >
                <YouTubeIcon />
              </a>
            )}
            <ThemeToggle />
            <button
              type="button"
              className="ibtn menu-btn"
              aria-expanded={open}
              aria-controls="sheet"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 9h16M4 15h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div id="sheet" className="sheet no-print" hidden={!open}>
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <Link href={hrefOf(i)} onClick={(e) => jump(e, i)}>
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <SearchOverlay />
    </>
  );
}
