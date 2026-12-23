import { projects } from "@/lib/projects";
import { activities, awardRecord, bio, languages, venues, videos } from "@/lib/content";

/**
 * What the header search looks through. The hidden research page is never in
 * this list: it is reached only by typing its name and pressing Enter.
 */
export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  kind: "Page" | "Section" | "Project" | "Award" | "Activity" | "Performance" | "Venue" | "Language";
  keywords: string;
};

export const searchEntries: SearchEntry[] = [
  { title: "Home", description: "The top of the site", href: "/", kind: "Page", keywords: "yuzhe chen pianist" },
  { title: "Biography", description: "A short biography", href: "/#biography", kind: "Section", keywords: `about ${bio.join(" ")}` },
  { title: "Activities", description: "Programs, festivals and fellowships", href: "/#activities", kind: "Section", keywords: "fellowship festival" },
  { title: "Performances", description: "Videos of recent performances", href: "/#performances", kind: "Section", keywords: "video piano youtube" },
  { title: "All performances", description: "Every performance, playable without YouTube", href: "/performances/", kind: "Page", keywords: "video piano recordings china" },
  { title: "Awards", description: "Selected honors: competitions and awards", href: "/#honors", kind: "Section", keywords: "honors awards competition prize" },
  { title: "Venues", description: "Halls and places performed", href: "/#venues", kind: "Section", keywords: "hall concert" },
  { title: "Projects", description: "Sites for Latin, modern languages, Roman history, music and school", href: "/projects/", kind: "Page", keywords: "projects learning tools latin languages history music planner" },
  ...projects.map((p) => ({
    title: p.title,
    description: p.tagline,
    href: `/projects/${p.slug}/`,
    kind: "Project" as const,
    keywords: `${p.keywords} ${p.does}`,
  })),
  // what the sections say, so a search finds a prize, a program or a hall by name
  ...awardRecord.flatMap((g) =>
    g.items.map((a) => ({ title: a.title, description: g.year, href: "/#honors", kind: "Award" as const, keywords: a.level })),
  ),
  ...activities.map((a) => ({
    title: a.title,
    description: `${a.org}, ${a.period}`,
    href: "/#activities",
    kind: "Activity" as const,
    keywords: "description" in a && a.description ? a.description : "",
  })),
  ...videos.map((v) => ({
    title: v.title,
    description: v.detail ?? "",
    href: "/#performances",
    kind: "Performance" as const,
    keywords: "video piano",
  })),
  ...venues.map((v) => ({ title: v.name, description: v.city, href: "/#venues", kind: "Venue" as const, keywords: "hall" })),
  ...languages.map((l) => ({ title: l.name, description: `${l.word}, ${l.level}`, href: "/#languages", kind: "Language" as const, keywords: "language" })),
];
