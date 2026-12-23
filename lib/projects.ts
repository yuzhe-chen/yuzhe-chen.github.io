/**
 * The projects. One entry per site, used by the gallery wheel and the cards
 * on /projects/ and by each project's own page at /projects/<slug>/.
 *
 * How these are written: plain statements of what the project is, who it is for
 * and what it does for them. No praise, no emphatic words, no technical
 * achievements, no claims that are not in the project itself (counts are real
 * counts). Never how it is built.
 * Screenshots are of the public pages (or of a test account), and show no
 * other person's data.
 */
export type Shot = { src: string; alt: string };
/** A picture's credit, when it is someone else's: who took it and under what licence. */
export type Credit = { what: string; author: string; licence: string; licenceUrl?: string; source: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** Shown only when a project is not yet open to everyone. */
  status: "Live" | "In development";
  /** One line for the gallery and the top of the project's page. */
  tagline: string;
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
  /**
   * The project's most characteristic picture, as its own site shows it, in
   * public/projects/feature (`name`-800/1600.webp). The gallery card and the top of the
   * project's page show it, and the current screenshot (shots[0]) on hover.
   */
  feature: { name: string; alt: string; credits?: Credit[] };
  /** A video about the project: the 11-character YouTube id and its title. */
  video?: { id: string; title: string };
  /** A video about the project on YouTube, played without YouTube's controls: its id, poster and title. */
  demo?: { id: string; poster: string; title: string };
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
    feature: {
      name: "interpres",
      alt: "The Tiber at dusk in Rome, with a lit stone bridge",
      credits: [{ what: "The Tiber at dusk", author: "Anil Öztas", licence: "CC BY 4.0", licenceUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Rom_(IT),_Br%C3%BCcke_%E2%80%9EPonte_Vittorio_Emanuele_II%E2%80%9C_--_2024_--_0732.jpg" }],
    },
    title: "Canere",
    status: "Live",
    tint: "#e3f3f2", // Canere's --sea-wash; its opening screen ends in a fresco, whose average is beige
    tagline: "A Latin reference for classmates and other Latin students, arranged the way their class works.",
    summary: "Canere began as a reference for classmates learning Latin. It follows the forms, principal parts and course stages their class works through.",
    does: "Students check a conjugation or a declension, look up a word with its principal parts, read a grammar sheet before a test, work through a Latin sentence in English and review the vocabulary for each stage of the Cambridge Latin Course.",
    story: [
      "Latin students often piece together a verb's forms and a word's meaning from several books and sites. Canere puts them in one place, in the order their course teaches them.",
      "A class can keep it open beside the day's lesson. The word lists follow the stages of the Cambridge Latin Course, from Caecilius in Pompeii onward.",
    ],
    features: [
      "Conjugation and declension tables, a dictionary that gives each word's dictionary form and principal parts, and grammar sheets on cases, adjectives and participles.",
      "A word list for each of stages 1 to 28 of the Cambridge Latin Course, and a translator from Latin into English that shows each word's role and meaning.",
    ],
    next: [
      "More grammar sheets.",
    ],
    timeline: [
      { date: "2026-09-06", label: "A first Latin reference, made for classmates" },
      { date: "2026-10-22", label: "Interpres opens as its own site for Latin students" },
      { date: "2026-10-23", label: "Grammar sheets and a word list for each course stage" },
      { date: "2026-12-05", label: "Renamed Canere; each page is a stop on the voyage of the Aeneid" },
      { date: "2026-12-06", label: "The translator reads each sentence word by word" },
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
    feature: {
      name: "trajans-column",
      alt: "Trajan's Column at sunset over the ruins of the Forum, with the Vittoriano behind",
    },
    title: "Trajan's Column",
    status: "Live",
    tagline: "The story carved on Trajan's Column, set at eye level for readers who have not been to Rome.",
    summary: "Trajan's Column in Rome tells the story of the Dacian Wars in carved stone, and most of it cannot be seen from the street. The site is for students of Latin and Roman history, and anyone else who wants to follow it.",
    does: "Readers climb the column scene by scene, read its inscription word by word, look at Trajan's coins, follow his conquests on a map and read what Roman writers said about him, in Latin and English.",
    story: [
      "The frieze wraps around the full height of the column, so from the ground most of it is out of sight.",
      "The site sets each scene at eye level and puts the Latin inscription beside an explanation, for readers who have not been to Rome.",
    ],
    features: [
      "A climb up the column with the frieze and its major scenes, a tour, Trajan's life and name, his bridge over the Danube and the city of Rome in his time.",
      "The inscription read word by word, with a drill on Roman abbreviations, a gallery of Trajan's coins, maps of the empire in AD 98 and AD 117, and Roman writers on Trajan in Latin and English.",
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
    feature: {
      name: "profe",
      alt: "The Plaza de España in Seville under a blue sky",
      credits: [{ what: "The Plaza de España, Seville", author: "kallerna", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Plaza_de_Espa%C3%B1a,_Seville_4.jpg" }],
    },
    title: "Profe",
    status: "Live",
    tagline: "A translator, conjugations, a dictionary and a tutor for learners of seven languages.",
    summary: "Profe is for people learning Spanish, French, Italian, German, Dutch, Portuguese or Japanese. It shows each word in sentences people have written, and its tutor says where each answer comes from.",
    does: "Learners translate in both directions, look up conjugations, read dictionary entries with example sentences from published writing, and ask a tutor that answers from the dictionary.",
    story: [
      "A language class can mean switching between a translator, a conjugation chart, a dictionary and a chat window. Profe puts them in one place, for learners in a class and on their own.",
      "Each answer shows its source. Learners can report a translation that looks wrong or a question the tutor could not answer, and those reports go to the person who keeps it up to date.",
    ],
    features: [
      "Each language has a two-way translator, a dictionary and a tutor, and every language but Japanese has conjugation tables. The tutor answers from the dictionary and the example sentences, and says so when it does not know.",
      "Spanish uses the dictionary of the Real Academia Española, and Japanese uses Japanese Wiktionary. Tilde is a daily Spanish word game.",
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
      { date: "2026-11-11", label: "Tilde, a daily Spanish word game" },
      { date: "2026-12-04", label: "Learners can report a wrong translation or an unanswered question" },
      { date: "2026-12-07", label: "Japanese added" },
    ],
    links: [{ label: "Open Profe", href: "https://profe-gpt.web.app" }],
    shots: [
      shot("profegpt", 1, "The Profe Spanish translator"),
      shot("profegpt", 2, "The Profe Spanish conjugation page with the verb hablar"),
      shot("profegpt", 3, "The Profe Spanish dictionary entry for casa, with example sentences"),
      shot("profegpt", 4, "The Profe tutor page in Spanish, with suggested questions"),
      shot("profegpt", 5, "The Profe French translator"),
      shot("profegpt", 6, "The Profe German dictionary entry for Zahnfleisch, with example sentences"),
    ],
    keywords: "spanish french italian german dutch portuguese japanese tilde language translator conjugation dictionary tutor",
  },
  {
    slug: "mazurka",
    feature: {
      name: "mazurka",
      alt: "Inside a grand piano: the strings, tuning pins, red felt and keys",
      credits: [{ what: "Inside a grand piano", author: "Wingchi Poon", licence: "CC BY-SA 3.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Steinway_grand_piano_strings_and_keys.JPG" }],
    },
    title: "Mazurka",
    status: "Live",
    tagline: "Piano tools for pianists and students of harmony: write music and hear harmonies for it, turn playing into a score, and practise with feedback.",
    summary: "Mazurka is a free site for pianists and students of harmony, with three tools: Write, Transcribe and Practice.",
    does: "Write a melody and ask for harmonies, turn a recording of your playing into a score, and practise a piece while Mazurka listens, follows along and marks mistakes.",
    story: [
      "Students of harmony learn by hearing several answers to the same melody and choosing between them.",
      "Mazurka offers harmonies as suggestions beside the melody, so a student hears what each choice does and keeps the ones they like. Transcribe and Practice followed, for writing down what was played and for practising it.",
    ],
    features: [
      "Write: a melody on the staff, played back on a piano, with harmonies in a Romantic, Late Romantic or Impressionist style. Each one can be accepted or rejected, and your own notes do not change. Scores export as MIDI, MusicXML and PDF.",
      "Transcribe: playing, from the microphone or a recording, written out as a score that opens in Write or Practice.",
      "Practice: Mazurka listens as you play through a piece, follows along and marks mistakes.",
    ],
    next: [
      "More harmonizing styles.",
    ],
    timeline: [
      { date: "2026-11-15", label: "Notation, with harmonies in the style of Chopin" },
      { date: "2026-11-16", label: "A cover page that shows what it does" },
      { date: "2026-12-06", label: "One site with three tools: Write, Transcribe and Practice" },
    ],
    links: [{ label: "Open Mazurka", href: "https://mazurka.web.app" }],
    shots: [
      shot("mazurka", 1, "The Mazurka home page, with Write, Transcribe and Practice"),
      shot("mazurka", 2, "Write, with the melody of Chopin's Nocturne in E-flat on the staff and the note tools open"),
      shot("mazurka", 3, "Three suggested harmonies for the Chopin nocturne, one previewed in purple on the staff"),
      shot("mazurka", 4, "Transcribe, with Ode to Joy written down from playing"),
      shot("mazurka", 5, "Practice marking wrong and corrected notes in Bach's Prelude in C"),
    ],
    keywords: "music notation composition harmony piano score chopin transcribe transcription practice practise",
  },
  {
    slug: "departed",
    feature: {
      name: "departed",
      alt: "Departed's timeline from 3500 BCE to 2000, with five clue pins over photographs of the pyramids, the Parthenon and a Japanese temple",
      credits: [
        { what: "The pyramids of Giza", author: "Ricardo Liberato", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg" },
        { what: "The Parthenon", author: "User:Mountain", licence: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Parthenon_from_west.jpg" },
        { what: "The Byodo-in", author: "Marco Almbauer", licence: "CC0", licenceUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:By%C5%8Dd%C5%8D-in,_Phoenix_Hall.jpg" },
        { what: "The Iron Bridge", author: "Nilfanion", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:The_Iron_Bridge_(8530).jpg" },
        { what: "The Chrysler Building", author: "Eric Marshall", licence: "CC BY 3.0", licenceUrl: "https://creativecommons.org/licenses/by/3.0", source: "https://commons.wikimedia.org/wiki/File:Chrysler_Building_from_Empire_State_Building_-_panoramio_(1).jpg" },
        { what: "The Shard", author: "Colin", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:The_Shard_at_sunset_2017-10-27.jpg" },
      ],
    },
    title: "Departed",
    status: "Live",
    tagline: "A daily history puzzle that friends compare each day, or play live together.",
    summary: "Departed is a daily puzzle about when things happened. Each case sets clues from different centuries on one timeline.",
    does: "Players place each clue on the timeline and see how close they came. Everyone gets the same case each day, so friends can compare results, and one train is played live in a group.",
    story: [
      "Placing an event in time is a skill, and a daily puzzle is a reason to practise it.",
      "Each case draws on events from many centuries. The result shows how far each guess was from the true date and what the clue was about.",
    ],
    features: [
      "Four trains run: the Disorient Express (seven cars, four suspects and one murderer), the Trans-Rushin' (seven cars, 25 seconds each), the Flying Shotsman (one car and one photograph) and the Orange Pip Special, played live by five to nine people. A rule book explains the scoring, and a lifetime score earns a rank from Passenger to Chairman.",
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
    feature: {
      name: "saxon-planner",
      alt: "The Great Falls of the Potomac: white water over rocks below a wooded ridge",
      credits: [{ what: "The Great Falls of the Potomac", author: "Bohemian Baltimore", licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Potomac_River_-_Great_Falls_26.jpg" }],
    },
    title: "Due Process",
    status: "Live",
    tagline: "A free planner for middle and high school students, set to each school's own calendar.",
    summary: "Due Process is for students at 111 middle and high schools in Fairfax County and Montgomery County. Each school sees its own name, colours and day schedule.",
    does: "Students add their classes and get a calendar for their school's days, with assignments, tests, to-dos and resources for each class, school news, a forum, chat and study sessions with classmates.",
    story: [
      "Assignments, tests and notes lived in different places, and none of them knew which kind of school day it was.",
      "Due Process shows what is due and what comes next on one page. It began at Langley High School as Saxon Planner, the name Langley students still see, and now follows the schedules of 111 schools. More than 800 accounts have been made.",
    ],
    features: [
      "Classes, a calendar with the school's own day schedule, assignments, tests, to-dos and resources for each class, a shared library of study resources, chat and study sessions with classmates, a forum with a board for each school subject, and school news.",
      "Students choose their school when they sign up, and can sign in with a personal Google account. The planner also opens inside a Google Doc or Sheet.",
    ],
    next: [
      "Keep it fast as more students join.",
      "A Google Docs, Sheets and Slides add-on, once Google has reviewed it.",
    ],
    timeline: [
      { date: "2026-11-11", label: "Chat with classmates" },
      { date: "2026-11-13", label: "Study sessions with classmates and shared classes" },
      { date: "2026-11-18", label: "A new home page and school news" },
      { date: "2026-12-07", label: "More than 500 accounts" },
      { date: "2026-12-18", label: "A forum with a board for each school subject" },
      { date: "2026-12-19", label: "Renamed Due Process, at dueprocess.web.app" },
      { date: "2026-12-21", label: "Open to 111 schools, each in its own colours, with Google sign-in" },
    ],
    links: [{ label: "Open Due Process", href: "https://dueprocess.web.app" }],
    demo: { id: "oINFwMPB888", poster: "/video/due-process-poster.webp", title: "Due Process in a minute" },
    shots: [
      shot("planner", 2, "The Courses page at Langley, with a card for each class and its upcoming assignments and exams"),
      shot("planner", 3, "The Calendar page in month view, with Langley's Green and Gold days marked"),
      shot("planner", 4, "The Assignments page listing upcoming work, coloured by class"),
      shot("planner", 5, "The Resources page with timelines, guides and reference sheets under each class"),
    ],
    keywords: "due process saxon planner forum school assignments calendar to-do homework study langley fairfax montgomery fcps mcps google docs sheets",
  },
];

/**
 * The project's name as its own site writes it (public/projects/wordmarks), used instead of our
 * title type wherever the project is named as a heading: on a light page, on a dark page, and
 * in white over a photograph. Trajan's Column and Departed letter their names in white or
 * cream, so on a light page they take their dark versions.
 */
export const markFor = (slug: string) => {
  const dir = "/projects/wordmarks";
  const lightSuffix = slug === "trajans-column" || slug === "departed" ? "-dark" : "";
  return {
    light: `${dir}/${slug}${lightSuffix}.svg`,
    dark: `${dir}/${slug}-white.svg`,
    photo: `${dir}/${slug}-white.svg`,
  };
};

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
