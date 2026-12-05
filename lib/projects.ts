/**
 * The learning tools. One entry per site, used by the gallery wheel and the
 * boxes on /projects/ and by each tool's own page at /projects/<slug>/.
 *
 * Every line describes what the tool does for a reader or learner, never how
 * it is built. Screenshots are of the public pages (or of a test account), and
 * show no other person's data.
 */
export type Shot = { src: string; alt: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  status: "Live" | "In development";
  /** One short line for the gallery. */
  tagline: string;
  /** An optional small fact shown in a box, such as how many people use it. */
  stat?: string;
  /** Who it is for and why, in a sentence or two, for the box. */
  summary: string;
  /** What a learner can do with it, in a sentence or two, for the box. */
  does: string;
  /** Page sections: Why, What it does, Next. */
  story: string[];
  features: string[];
  next: string[];
  /** Dated milestones for learners, oldest first. `date` is shown as written. */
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
    tagline: "Latin, the way it is taught.",
    summary: "People study Latin to read Roman history and literature in its own words. Canere gives students a reference arranged the way a Latin class works.",
    does: "Any verb conjugated, any noun declined, any word looked up with its principal parts, grammar sheets, and the vocabulary for each stage of the Cambridge Latin Course.",
    story: [
      "General reference sites treat Latin as an afterthought, yet it is where many students first learn how a language is put together, and how they come to hear Roman voices directly.",
      "Canere is arranged around how Latin is studied: forms, principal parts and the stages of a course. A student can open it beside the day's lesson and find exactly what that lesson asks for.",
    ],
    features: [
      "Students conjugate any verb, decline any noun or adjective, and look up any word with its principal parts. Grammar sheets cover cases, adjectives and participles.",
      "Each stage of the Cambridge Latin Course has its own word list, so a class can review exactly the vocabulary it has met.",
    ],
    next: [
      "A translator that explains each step of building a Latin sentence.",
      "More grammar sheets.",
    ],
    timeline: [
      { date: "2026-09-06", label: "A first Latin reference for classmates" },
      { date: "2026-10-22", label: "Interpres opens as its own site for Latin students" },
      { date: "2026-10-23", label: "Grammar sheets and a word list for each course stage" },
      { date: "2026-12-05", label: "Renamed Canere, with each page a stop on the voyage of the Aeneid" },
    ],
    links: [{ label: "Open Canere", href: "https://canere.web.app" }],
    shots: [
      shot("canere", 1, "The Canere home page: look up a word, beside the walls of Troy"),
      shot("canere", 2, "The Canere conjugation page with amo, beside the Strait of Messina"),
      shot("canere", 3, "The Canere declension page with the cases of puella, beside Carthage"),
      shot("canere", 4, "The Canere dictionary with a lookup of canem, beside the Sicilian coast"),
      shot("canere", 5, "The Canere grammar page with its three sheets, beside the cave of the Sibyl at Cumae"),
    ],
    keywords: "latin dictionary conjugation declension grammar cambridge",
  },
  {
    slug: "trajans-column",
    title: "Trajan's Column",
    status: "Live",
    tagline: "A hundred feet of carved story, brought down to eye level.",
    summary: "One of Rome's great works of art tells the story of a war in carved stone, but from the street most of it cannot be seen. This site lets anyone read it, with the Latin explained along the way.",
    does: "A walk up the column's carved story, then its inscription, Trajan's coins, a map of his conquests and what Roman writers said about him, with every piece of Latin explained.",
    story: [
      "The column in Rome carries a story of the Dacian Wars around its full height, and from the ground most of it is out of sight.",
      "The site brings the whole frieze to eye level and sets the Latin inscription beside an explanation, so history, art and language arrive together for a reader who has never been to Rome.",
    ],
    features: [
      "Readers climb the column with the whole frieze wrapped around it and stop at the major scenes. They read the inscription word by word, examine Trajan's coins up close, follow his conquests on a map of the empire and read what Roman writers said about him, in Latin and English.",
    ],
    next: [
      "More scenes along the climb.",
      "More coins in the gallery.",
    ],
    timeline: [
      { date: "2026-10-27", label: "The climb, the coins, the map and the inscription open to readers" },
      { date: "2026-10-27", label: "A coin gallery and the inscription shown full screen" },
      { date: "2026-11-13", label: "Plainer explanations throughout" },
    ],
    links: [{ label: "Open Trajan's Column", href: "https://trajans-column.web.app" }],
    shots: [
      shot("trajans", 1, "The opening screen of the Trajan's Column site with the column and the Roman Forum"),
      shot("trajans", 2, "The Trajan's Column overview with the column in numbers"),
      shot("trajans", 3, "A silver denarius showing the column, front and back"),
      shot("trajans", 4, "The inscription at the base of the column read with a magnifying glass"),
      shot("trajans", 5, "The portrait of Trajan with his birth, reign and death"),
      shot("trajans", 6, "The map of the empire at AD 117 with a timeline of his conquests"),
      shot("trajans", 7, "What the Romans said about Trajan, in Latin and English"),
    ],
    keywords: "rome roman history latin inscription coins map dacian wars",
  },
  {
    slug: "profe",
    title: "Profe",
    status: "Live",
    tagline: "Six languages, and the reasons behind each word.",
    summary: "Learning a language is learning how other people think and speak. Profe lets learners meet each word in sentences people have written, with a tutor that is honest about what it knows.",
    does: "Helps people learn Spanish, French, Italian, German, Dutch and Portuguese: translations, every verb conjugated, a dictionary with example sentences from published writing, and a tutor that shows where each answer comes from.",
    story: [
      "In Spanish class I kept switching between a translator, a conjugation chart, a dictionary and a chat window, and none of them showed how the language is used by the people who speak it.",
      "Profe puts all of that in one place, and every answer shows its source. A learner can trust what they are being taught and see each word in the sentences where it lives.",
    ],
    features: [
      "Each language has a two-way translator, conjugation tables for every verb, a dictionary and a tutor. The tutor answers from the dictionary and the example sentences, and says so when it does not know.",
      "Spanish draws on the dictionary of the Real Academia Española. French, Italian, German, Dutch and Portuguese followed, each with the same tools.",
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
      shot("profegpt", 1, "The Profe home page with the language picker and a Spanish word of the day"),
      shot("profegpt", 2, "The Profe language picker with a landmark for each language"),
      shot("profegpt", 3, "A Profe French dictionary entry for ordinateur with example sentences"),
      shot("profegpt", 4, "The Profe French conjugation page with the verb parler"),
      shot("profegpt", 5, "The Profe French front page"),
      shot("profegpt", 6, "The Profe tutor page with suggested questions about French"),
      shot("profegpt", 7, "A Profe German dictionary entry for Zahnfleisch with example sentences"),
    ],
    keywords: "spanish french italian german dutch portuguese language translator conjugation dictionary tutor",
  },
  {
    slug: "mazurka",
    title: "Mazurka",
    status: "Live",
    tagline: "Write music and hear the harmony.",
    summary: "As a pianist I know how much music is lost when it cannot be written down. Mazurka lets anyone with a melody in their head put it on the page and hear how it could be harmonized.",
    does: "A free place to write music on the staff, hear it played, and ask for harmonies to accept or reject. It suggests and never overwrites what you wrote, so it teaches harmony by example.",
    story: [
      "Notation should feel like writing music, not operating a machine. Students of harmony learn most when they hear several answers to the same melody and choose between them.",
      "Mazurka offers harmonies as suggestions beside the melody, so a student hears what each choice does and keeps the ones they like. It is free, so anyone can try it.",
    ],
    features: [
      "Write a melody on the staff, hear it play, and ask for harmonies in several styles. Each one can be accepted or rejected, and your own notes are never changed.",
    ],
    next: [
      "More harmonizing styles.",
    ],
    timeline: [
      { date: "2026-11-15", label: "Notation with harmonies in the style of Chopin" },
      { date: "2026-11-16", label: "A cover page that shows what it can do" },
    ],
    links: [{ label: "Open Mazurka", href: "https://mazurka.web.app" }],
    shots: [
      shot("mazurka", 1, "The Mazurka home page: Write music, hear the harmony"),
      shot("mazurka", 2, "The Mazurka features: engraved notation, chords and harmonies"),
      shot("mazurka", 3, "Mazurka in three steps: write or open, harmonize, accept and share"),
      shot("mazurka", 4, "Mazurka with a Chopin nocturne melody on the staff"),
      shot("mazurka", 5, "The Mazurka harmony panel with its three styles and textures"),
    ],
    keywords: "music notation composition harmony piano score chopin",
  },
  {
    slug: "departed",
    title: "Departed",
    status: "Live",
    tagline: "A daily mystery that teaches history.",
    summary: "History sticks when it is a story. Departed sets seven mysteries in seven eras, so a daily puzzle becomes a small lesson in when things happened.",
    does: "A daily history puzzle on a train through time: seven passengers die in seven eras, players date each death from its clue, then name the murderer.",
    story: [
      "Puzzles that reward close reading can teach. A train that passes through history places seven deaths in seven eras, and each clue is a piece of history the player has to place in time.",
      "A new case each day gives people a reason to come back, and each case leaves them knowing a little more about when the world changed.",
    ],
    features: [
      "Players date each death by placing its clue on a timeline, lock in a guess and see how close they came, then weigh the evidence to name the murderer. A rule book explains the scoring, and friends can play together.",
    ],
    next: [
      "More trains and more cases.",
    ],
    timeline: [
      { date: "2026-11-10", label: "The first daily case" },
      { date: "2026-11-11", label: "Photographs from each era and a second round of evidence" },
      { date: "2026-11-13", label: "Shorter trains for a quicker case" },
      { date: "2026-11-15", label: "Play with friends" },
    ],
    links: [{ label: "Play Departed", href: "https://epitaph.web.app" }],
    shots: [
      shot("departed", 1, "A Departed case in progress: a clue card about the Organization of Afro-American Unity above the timeline"),
      shot("departed", 2, "A Departed clue placed on the timeline at 1309 with the pin set"),
      shot("departed", 3, "The Departed photograph stage after locking in a pin"),
      shot("departed", 4, "The Departed rule book"),
      shot("departed", 5, "The Departed list of trains at the station"),
    ],
    keywords: "mystery puzzle train history daily timeline",
  },
  {
    slug: "saxon-planner",
    title: "Saxon Planner",
    status: "Live",
    tagline: "A calmer school week.",
    stat: "390+ accounts",
    summary: "School is stressful when everything lives in a different place. Saxon Planner lets students at my school see, at a glance, what is due and what comes next.",
    does: "A planner that follows how my school's days run: classes, a calendar that knows the two kinds of school day, assignments, resources for each class, school news, and study sessions with classmates.",
    story: [
      "Assignments, tests and notes lived in different places, and none of them knew which kind of school day it was. For a student that adds up to stress.",
      "Saxon Planner answers what is due and what to do next on one page, and gives classmates a place to study together. More than 390 accounts have been made.",
    ],
    features: [
      "Students add their classes and get a calendar for both kinds of school day. Assignments, tests, to-dos and resources for each class sit together, with study sessions and school news beside them.",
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
    keywords: "planner school assignments calendar to-do homework study",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
