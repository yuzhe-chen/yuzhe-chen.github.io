import { activities, awardRecord, bio, venues, videos } from "@/lib/content";

export type NavItem = { id: string; label: string; href?: string };

const all: (NavItem & { show: boolean })[] = [
  { id: "biography", label: "Biography", show: bio.length > 0 },
  { id: "activities", label: "Activities", show: activities.length > 0 },
  { id: "performances", label: "Performances", show: videos.length > 0 },
  { id: "honors", label: "Awards", show: awardRecord.length > 0 },
  { id: "projects", label: "Projects", show: true },
  { id: "venues", label: "Venues", show: venues.length > 0 },
];

/** The bar's tabs on the home page: each scrolls to its section. */
export const nav: NavItem[] = all
  .filter((s) => s.show)
  .map(({ id, label, href }) => ({ id, label, href }));

/** The same tabs from another page: each one goes back to its home section. */
export const navFromElsewhere: NavItem[] = nav.map((i) => ({
  ...i,
  href: i.href ?? `/#${i.id}`,
}));

/** From a project's own page: Projects goes to the page of all projects, the rest go home. */
export const navFromProject: NavItem[] = navFromElsewhere.map((i) =>
  i.id === "projects" ? { ...i, href: "/projects/" } : i,
);
