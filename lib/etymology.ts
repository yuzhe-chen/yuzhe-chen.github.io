/**
 * The small line of etymology under each section's heading: where the word
 * comes from. Each was checked against Wiktionary's entry for the word itself,
 * and the Latin is given in full: a verb by its four principal parts (the first
 * person present, the present infinitive, the perfect and the supine), a noun by
 * its nominative, its genitive and its gender.
 *
 * No middle dots (the "·" kind) anywhere. The gender is written the usual way,
 * with a full stop: "m." and "f.". A string is plain text and `{ t }` is a
 * foreign term, set in italics.
 *
 * A heading of two words gets a line for each, in the order of the words, so
 * "Selected Honors" has a line for "select" and one for "honor".
 */
export type EtymPart = string | { t: string };

export type Etymology = EtymPart[];

export const etymologies: Record<string, Etymology[]> = {
  biography: [
    ["Greek ", { t: "bíos, bíou, m." }, ", “life” + ", { t: "-graphía" }, ", “writing”"],
  ],
  activities: [
    ["Latin ", { t: "agō, agere, ēgī, āctum" }, ", “to do”"],
  ],
  performances: [
    ["Old French ", { t: "parfornir" }, ", “to accomplish”"],
  ],
  honors: [
    ["Latin ", { t: "sēligō, sēligere, sēlēgī, sēlēctum" }, ", “to choose out”"],
    ["Latin ", { t: "honor, honōris, m." }, ", “esteem, dignity”"],
  ],
  projects: [
    ["Latin ", { t: "prōiciō, prōicere, prōiēcī, prōiectum" }, ", “to throw forth”"],
  ],
  venues: [
    [
      "Old French ",
      { t: "venue" },
      ", from ",
      { t: "venir" },
      ", from Latin ",
      { t: "veniō, venīre, vēnī, ventum" },
      ", “to come”",
    ],
  ],
  error: [
    ["Latin ", { t: "errō, errāre, errāvī, errātum" }, ", “to wander”"],
  ],
  languages: [
    ["Latin ", { t: "lingua, linguae, f." }, ", “tongue”"],
  ],
  credits: [
    ["Latin ", { t: "crēdō, crēdere, crēdidī, crēditum" }, ", “to believe, to entrust”"],
  ],
};

/**
 * Each line's journey, oldest form first, for the trail that opens when the line is
 * pressed. One trail per line, in the same order. Every step is from Wiktionary's entry
 * for the English word (and the Greek and Latin it names); a reconstructed form keeps
 * its asterisk. `gloss` is the meaning, given where the form first appears with one.
 */
export type Step = { lang: string; word: string; gloss?: string };

export const trails: Record<keyof typeof etymologies, Step[][]> = {
  biography: [
    [
      { lang: "Ancient Greek", word: "βιογραφία", gloss: "life-writing" },
      { lang: "New Latin", word: "biographia" },
      { lang: "English", word: "biography" },
    ],
  ],
  activities: [
    [
      { lang: "Latin", word: "agō", gloss: "to do" },
      { lang: "Latin", word: "āctīvitās" },
      { lang: "Middle French", word: "activité" },
      { lang: "English", word: "activity" },
    ],
  ],
  performances: [
    [
      { lang: "Proto-Germanic", word: "*frumjaną", gloss: "to further" },
      { lang: "Frankish", word: "*frummjan", gloss: "to accomplish" },
      { lang: "Old French", word: "parfornir" },
      { lang: "Anglo-Norman", word: "performer" },
      { lang: "Middle English", word: "parfourmaunce" },
      { lang: "English", word: "performance" },
    ],
  ],
  honors: [
    [
      { lang: "Latin", word: "legō", gloss: "to gather" },
      { lang: "Latin", word: "sēligō", gloss: "to choose out" },
      { lang: "Latin", word: "sēlēctus" },
      { lang: "English", word: "select" },
    ],
    [
      { lang: "Latin", word: "honor", gloss: "esteem" },
      { lang: "Old French", word: "honor" },
      { lang: "Anglo-Norman", word: "honour" },
      { lang: "Middle English", word: "honour" },
      { lang: "English", word: "honor" },
    ],
  ],
  projects: [
    [
      { lang: "Latin", word: "prōiciō", gloss: "to throw forth" },
      { lang: "Latin", word: "prōiectus" },
      { lang: "English", word: "project" },
    ],
  ],
  venues: [
    [
      { lang: "Proto-Indo-European", word: "*gʷem-", gloss: "to come" },
      { lang: "Latin", word: "veniō" },
      { lang: "Old French", word: "venue", gloss: "a coming" },
      { lang: "Middle English", word: "venu" },
      { lang: "English", word: "venue" },
    ],
  ],
  error: [
    [
      { lang: "Proto-Indo-European", word: "*h₁ers-" },
      { lang: "Latin", word: "errō", gloss: "to wander" },
      { lang: "Latin", word: "error", gloss: "wandering about" },
      { lang: "Old French", word: "error" },
      { lang: "Anglo-Norman", word: "errour" },
      { lang: "Middle English", word: "errour" },
      { lang: "English", word: "error" },
    ],
  ],
  languages: [
    [
      { lang: "Proto-Indo-European", word: "*dn̥ǵʰwéh₂s", gloss: "tongue" },
      { lang: "Old Latin", word: "dingua" },
      { lang: "Latin", word: "lingua" },
      { lang: "Vulgar Latin", word: "*linguāticum" },
      { lang: "Old French", word: "language" },
      { lang: "Middle English", word: "langage" },
      { lang: "English", word: "language" },
    ],
  ],
  credits: [
    [
      { lang: "Latin", word: "crēdō", gloss: "to believe" },
      { lang: "Latin", word: "crēditum", gloss: "a loan" },
      { lang: "Italian", word: "credito" },
      { lang: "Middle French", word: "crédit" },
      { lang: "English", word: "credit" },
    ],
  ],
};
