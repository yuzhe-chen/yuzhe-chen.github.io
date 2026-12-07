/**
 * The projects. One entry per site, used by the gallery wheel and the cards
 * on /projects/ and by each project's own page at /projects/<slug>/.
 *
 * How these are written: plain statements of what the project is, who uses it
 * and what they can do with it. No praise, no emphasis, no claims that are not
 * in the project itself (counts are real counts). Never how it is built.
 * Screenshots are of the public pages (or of a test account), and show no
 * other person's data.
 */
export type Shot = { src: string; alt: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** Shown only when a project is not yet open to everyone. */
  status: "Live" | "In development";
  /** One line for the gallery and the top of the project's page. */
  tagline: string;
  /** An optional fact shown in a small box, such as how many people use it. */
  stat?: string;
  /**
   * The card's colour, when the average of the screenshot (lib/tints.ts) is not
   * the site's own colour: taken from the project's own design tokens.
   */
  tint?: string;
  /** Who it is for, in a sentence or two, for the card. */
  summary: string;
  /** What people do with it, in a sentence or two, for the card. */
  does: string;
  /** Page sections: Why, What it does, Next. */
  story: string[];
  features: string[];
  next: string[];
  /** Dated changes, oldest first. `date` is an ISO day. */
  timeline: { date: string; label: string }[];
  /** The live site. */
  links: ProjectLink[];
  shots: Shot[];
  /** Words the search also matches. */
  keywords: string;
};

const shot = (slug: string, n: number, alt: string): Shot => ({
  src: `/projects/${slug}-${n}.webp`,
  alt,
});

export const projects: Project[] = [
  {
    slug: "interpres",
    title: "Canere",
    status: "Live",
    tint: "#e3f3f2", // Canere's --sea-wash; its opening screen ends in a fresco, whose average is beige
    tagline: "A Latin reference arranged the way a Latin class works.",
    summary: "Canere is for students of Latin. It follows the forms, principal parts and course stages a class works through.",
    does: "Students conjugate verbs, decline nouns and adjectives, look up words with their principal parts, read grammar sheets, translate Latin into English and review the vocabulary for each stage of the Cambridge Latin Course.",
    story: [
      "Latin is often where students first see how a language is put together. General reference sites treat it as one language among many; Canere is organised around how it is taught.",
      "A class can keep it open beside the day's lesson. The word lists follow the stages of the Cambridge Latin Course, from Caecilius in Pompeii onward.",
    ],
    features: [
      "Conjugation and declension tables, a dictionary that gives each word's dictionary form and principal parts, and grammar sheets on cases, adjectives and participles.",
      "A word list for each stage of the Cambridge Latin Course, and a translator from Latin into English.",
    ],
    next: [
      "Translations that show how each sentence is built.",
      "More grammar sheets.",
    ],
    timeline: [
      { date: "2026-09-06", label: "A first Latin reference, made for classmates" },
      { date: "2026-10-22", label: "Interpres opens as its own site for Latin students" },
      { date: "2026-10-23", label: "Grammar sheets and a word list for each course stage" },
      { date: "2026-12-05", label: "Renamed Canere; each page is a stop on the voyage of the Aeneid" },
    ],
    links: [{ label: "Open Canere", href: "https://canere.web.app" }],
    shots: [
      shot("canere", 1, "The Canere home page with the word search, the Tiber at dusk and the word of the day"),
      shot("canere", 2, "The Canere conjugation page with the verb amo, to love"),
      shot("canere", 3, "The Canere declension page with the noun puella"),
      shot("canere", 4, "The Canere dictionary reading canis as a form of cano, to sing"),
      shot("canere", 5, "The Canere word lists for the stages of the Cambridge Latin Course"),
    ],
    keywords: "latin dictionary conjugation declension grammar cambridge translator",
  },
  {
    slug: "trajans-column",
    title: "Trajan's Column",
    status: "Live",
    tagline: "The carvings on Trajan's Column, scene by scene, with the Latin explained.",
    summary: "Trajan's Column in Rome tells the story of the Dacian Wars in carved stone, and most of it cannot be seen from the street. This site is for readers who want to follow it.",
    does: "Readers climb the column scene by scene, read its inscription word by word, look at Trajan's coins, follow his conquests on a map and read what Roman writers said about him, in Latin and English.",
    story: [
      "The frieze wraps around the full height of the column, so from the ground most of it is out of sight.",
      "The site sets each scene at eye level and puts the Latin inscription beside an explanation, for readers who have not been to Rome.",
    ],
    features: [
      "A climb up the column with the frieze and its major scenes, the inscription read word by word, a gallery of Trajan's coins, a map of the empire in AD 117, and Roman writers on Trajan in Latin and English.",
    ],
    next: [
      "More scenes along the climb.",
      "More coins in the gallery.",
    ],
    timeline: [
      { date: "2026-10-27", label: "The climb, the coins, the map and the inscription open to readers" },
      { date: "2026-10-27", label: "A coin gallery and a full-screen view of the inscription" },
      { date: "2026-11-13", label: "Plainer explanations throughout" },
    ],
    links: [{ label: "Open Trajan's Column", href: "https://trajans-column.web.app" }],
    shots: [
      shot("trajans", 1, "The opening screen of the Trajan's Column site with the column and the Roman Forum"),
      shot("trajans", 2, "The Trajan's Column overview with the column in numbers"),
      shot("trajans", 3, "A silver denarius showing the column, front and back"),
      shot("trajans", 4, "The inscription at the base of the column read with a magnifying glass"),
      shot("trajans", 5, "The portrait of Trajan with his birth, reign and death"),
      shot("trajans", 6, "The map of the empire in AD 117 with a timeline of his conquests"),
      shot("trajans", 7, "What the Romans said about Trajan, in Latin and English"),
    ],
    keywords: "rome roman history latin inscription coins map dacian wars",
  },
  {
    slug: "profe",
    title: "Profe",
    status: "Live",
    tagline: "A translator, conjugations, a dictionary and a tutor in six languages.",
    summary: "Profe is for people learning Spanish, French, Italian, German, Dutch or Portuguese. It shows each word in sentences people have written, and its tutor says where each answer comes from.",
    does: "Learners translate in both directions, look up conjugations, read dictionary entries with example sentences from published writing, and ask a tutor that answers from the dictionary.",
    story: [
      "A language class can mean switching between a translator, a conjugation chart, a dictionary and a chat window. Profe puts them in one place.",
      "Each answer shows its source. Learners can report a translation that looks wrong or a question the tutor could not answer, and those reports go to the person who keeps it up to date.",
    ],
    features: [
      "Each language has a two-way translator, conjugation tables, a dictionary and a tutor. The tutor answers from the dictionary and the example sentences, and says so when it does not know.",
      "Spanish uses the dictionary of the Real Academia Española. French, Italian, German, Dutch and Portuguese have the same tools.",
    ],
    next: [
      "Check the newer languages against more dictionaries.",
      "More example sentences for less common words.",
    ],
    timeline: [
      { date: "2026-09-05", label: "Spanish: translator, conjugations, dictionary and tutor" },
      { date: "2026-09-06", label: "French added" },
      { date: "2026-09-07", label: "Example sentences from published writing" },
      { date: "2026-10-22", label: "Italian added" },
      { date: "2026-11-10", label: "German, Dutch and Portuguese added" },
    ],
    links: [{ label: "Open Profe", href: "https://profegpt.web.app" }],
    shots: [
      shot("profegpt", 1, "The Profe Spanish translator"),
      shot("profegpt", 2, "The Profe Spanish conjugation page with the verb hablar"),
      shot("profegpt", 3, "The Profe Spanish dictionary entry for casa, with example sentences"),
      shot("profegpt", 4, "The Profe tutor page in Spanish, with suggested questions"),
      shot("profegpt", 5, "The Profe French translator"),
      shot("profegpt", 6, "The Profe German dictionary entry for Zahnfleisch, with example sentences"),
    ],
    keywords: "spanish french italian german dutch portuguese language translator conjugation dictionary tutor",
  },
  {
    slug: "mazurka",
    title: "Mazurka",
    status: "Live",
    tagline: "Write music on the staff and hear harmonies for it.",
    summary: "Mazurka is a free notation site for anyone who wants to write down a melody and hear how it could be harmonized.",
    does: "Write notes on the staff, hear them played and ask for harmonies in several styles. Each suggestion can be accepted or rejected, and the notes you wrote stay as they are.",
    story: [
      "Students of harmony learn by hearing several answers to the same melody and choosing between them.",
      "Mazurka offers harmonies as suggestions beside the melody, so a student hears what each choice does and keeps the ones they like. Finished scores can be shared.",
    ],
    features: [
      "Write a melody on the staff, hear it played and ask for harmonies in several styles. Each one can be accepted or rejected, and your own notes do not change.",
    ],
    next: [
      "More harmonizing styles.",
    ],
    timeline: [
      { date: "2026-11-15", label: "Notation, with harmonies in the style of Chopin" },
      { date: "2026-11-16", label: "A cover page that shows what it does" },
    ],
    links: [{ label: "Open Mazurka", href: "https://mazurka.web.app" }],
    shots: [
      shot("mazurka", 1, "The Mazurka home page: Write music, hear the harmony"),
      shot("mazurka", 2, "The Mazurka features: engraved notation, chords, two voices and three harmony styles"),
      shot("mazurka", 3, "How to get started with Mazurka: write or open, harmonize, accept and share"),
      shot("mazurka", 4, "The Mazurka studio with the melody of a Chopin nocturne on the staff"),
      shot("mazurka", 5, "The Mazurka harmony panel with its styles and textures"),
    ],
    keywords: "music notation composition harmony piano score chopin",
  },
  {
    slug: "departed",
    title: "Departed",
    status: "Live",
    tagline: "A daily history puzzle on a train through time.",
    summary: "Departed is a daily puzzle about when things happened. Each case sets clues from different centuries on one timeline.",
    does: "Players place each clue on the timeline and see how close they came. Everyone gets the same case each day, so friends can compare results, and one train is played live in a group.",
    story: [
      "Placing an event in time is a skill, and a daily puzzle is a reason to practise it.",
      "Each case draws on events from many centuries. The result shows how far each guess was from the true date and what the clue was about.",
    ],
    features: [
      "Four trains run: the Disorient Express (seven cars, four suspects and one murderer), the Trans-Rushin' (seven cars, 25 seconds each), the Flying Shotsman (one car and one photograph) and the Orange Pip Special, played live by five to nine people. A rule book explains the scoring.",
    ],
    next: [
      "More cases and more trains.",
    ],
    timeline: [
      { date: "2026-11-10", label: "The first daily case" },
      { date: "2026-11-11", label: "Photographs from each era and a second round of evidence" },
      { date: "2026-11-13", label: "Shorter trains for a quicker case" },
      { date: "2026-11-15", label: "The Orange Pip Special, played live with friends" },
    ],
    links: [{ label: "Play Departed", href: "https://epitaph.web.app" }],
    shots: [
      shot("departed", 1, "A Disorient Express case: the first car's victim and clue on the evidence sheet below the timeline"),
      shot("departed", 2, "The first clue placed on the timeline at 1949"),
      shot("departed", 3, "The Flying Shotsman: the murderer's train passing a night platform, with the viewfinder"),
      shot("departed", 4, "The Departed rule book"),
      shot("departed", 5, "The Departed departures board with the four trains"),
    ],
    keywords: "mystery puzzle train history daily timeline",
  },
  {
    slug: "saxon-planner",
    title: "Saxon Planner",
    status: "Live",
    tagline: "A planner for students at Langley High School.",
    stat: "390+ accounts",
    summary: "Saxon Planner is for students at Langley High School. It follows the school's Green and Gold days.",
    does: "Students add their classes and get a calendar for both kinds of school day, with assignments, tests, to-dos and resources for each class, school news, and study sessions with classmates.",
    story: [
      "Assignments, tests and notes lived in different places, and none of them knew which kind of school day it was.",
      "Saxon Planner shows what is due and what comes next on one page. Students share study resources in a common library and plan study sessions together. More than 390 accounts have been made.",
    ],
    features: [
      "Classes, a calendar for Green and Gold days, assignments, tests, to-dos and resources for each class, a shared library of study resources, study sessions with classmates and school news.",
    ],
    next: [
      "Keep it fast as more students join.",
    ],
    timeline: [
      { date: "2026-11-13", label: "Study sessions with classmates and shared classes" },
      { date: "2026-11-18", label: "A new home page and school news" },
    ],
    links: [{ label: "Open Saxon Planner", href: "https://saxonplanner.web.app" }],
    shots: [
      shot("planner", 2, "The Courses page with a card for each class"),
      shot("planner", 3, "The Calendar page in month view with the two kinds of school day marked"),
      shot("planner", 4, "The Assignments page, sorted by due date"),
      shot("planner", 5, "The Resources page with a shelf for each class"),
      shot("planner", 6, "The Tools page with the graphing calculator, GPA calculator, timer and clock"),
    ],
    keywords: "planner school assignments calendar to-do homework study langley",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
