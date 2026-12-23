import { activities, awardRecord, bio, venues, videos } from "@/lib/content";

/** `also`: further sections the tab stands for, so it stays marked while they are read. */
export type NavItem = { id: string; label: string; href?: string; also?: string[] };

const all: (NavItem & { show: boolean })[] = [
  { id: "biography", label: "Biography", show: bio.length > 0 },
  { id: "activities", label: "Activities", show: activities.length > 0 },
  { id: "performances", label: "Performances", show: videos.length > 0 },
  { id: "honors", label: "Awards", show: awardRecord.length > 0 },
  { id: "projects", label: "Projects", show: true },
  // the last sections together: Venues, then Languages (and Writing, once it has pieces)
  { id: "venues", label: "Other", show: venues.length > 0, also: ["languages", "writing"] },
];

/** The bar's tabs on the home page: each scrolls to its section. */
export const nav: NavItem[] = all
  .filter((s) => s.show)
  .map(({ id, label, href, also }) => ({ id, label, href, also }));

/** The same tabs from another page: each one goes back to its home section. */
export const navFromElsewhere: NavItem[] = nav.map((i) => ({
  ...i,
  href: i.href ?? `/#${i.id}`,
}));

/** From a project's own page: Projects goes to the page of all projects, the rest go home. */
export const navFromProject: NavItem[] = navFromElsewhere.map((i) =>
  i.id === "projects" ? { ...i, href: "/projects/" } : i,
);
