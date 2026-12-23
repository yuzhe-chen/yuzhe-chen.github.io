/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE, and only this file, to update the site.
 *
 *  Content pulled from yuzhe-chen.github.io (Sept 2026).
 *  Anything marked TODO is a guess or a gap. Fix those first.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Yuzhe (Julian) Chen",
  // What the hero is headed with. The full name above still carries the page
  // title, the structured data and the alt text.
  shortName: "Yuzhe Chen",
  tagline:
    "Award-winning pianist, connoisseur of languages and aficionado of history.",
  school: "Langley High School, Class of 2028",
  // The site's own address. Search engines need the absolute URL to build a
  // canonical link and a sitemap, so everything that needs one reads it here.
  siteUrl: "https://yuzhe-chen.github.io",
  metaDescription:
    "Yuzhe (Julian) Chen, pianist and student at Langley High School. Competition awards, National Symphony Orchestra chamber program, and service through music.",
  // One portrait, both themes. Set to null to fall back to the monogram.
  photoLight: "/portrait-light.jpg" as string | null, // cropped from MVC_4948.jpg
};

/** Nav and hero links. No contact details: the site deliberately carries none. */
export const links = [
  { label: "YouTube", href: "https://www.youtube.com/@julianchenmusic" },
  // { label: "Résumé (PDF)", href: "/resume.pdf" },
];

/** Julian's biography, in the third person. */
export const bio = [
  "Yuzhe (Julian) Chen is a junior at Langley High School. Currently, he studies piano with Dr. Dmitri Nazarenko and music theory with Ms. Lora Baronian.",
  "Julian is a 2027 National YoungArts Winner in Piano. He has won top prizes in piano competitions at regional, national, and international levels, including the MTNA Piano Competition (Virginia State Winner in 2026-2027; 3rd place in the National Final and Winner in Southern Division and Virginia State in 2025-2026; 2nd place in Eastern Division and Maryland State Winner in 2024-2025), Friday Morning Music Club Piano Competition (1st Place and George Manos Prize), MSMTA Gertrude Brown Memorial Concerto Competition (winner in 2022, 2024, and 2026), Maryland State Music Teachers Association Elizabeth R. Davis Memorial Piano Competition (1st place in 2025), Thomas F. Hulbert International Piano Competition, William Knabe Piano Institute (2nd place in 2023, 2025), MSMTA Chase Sonata Competition (2024), Maria and Nataliya Yeshchenko International II Piano Competition (Grand Prix among 6 age categories in 2023), and Kaufman International Youth Piano Competition (1st place and the Steinway & Sons Prize for the best Romantic Piece in Junior I group, 2022).",
  "Julian has performed at the Kennedy Center, Merkin Hall, the Linehan Concert Hall, the Beethoven House, and Harris Theatre. He has been featured on NPR's Daily Joy program, and was an NSO Youth Fellow in the Chamber Program (2025-2026).",
  "Apart from being a musician, Julian is a linguist, a globetrotter, and a booknerd. He speaks fluent Chinese, English, French, and Spanish, and reports for the school magazine Saxon Scope. He also serves as chief intern of the Tacy Foundation, a non-profit dedicated to helping his elderly community through the power of music. He spends his free time playing tennis, hiking, and taking photos. His favorite museums are the Smithsonian National Museum of Natural History, the Museo Nacional del Prado, and the Louvre, and the artists he keeps coming back to are Monet and Schumann.",
];

/**
 * The complete record, grouped by academic year, using each competition's
 * official name rather than the abbreviation people say out loud.
 *
 * Which year an award belongs to follows the school calendar, not the
 * calendar year: September to December falls in the year that just started,
 * and January to August -- summer competitions included -- falls in the year
 * that is finishing. So the MTNA state round in the autumn, the division
 * round the following January and the national final that March all land in
 * the same academic year, which is the point of grouping them this way.
 *
 * Order within a year: every music award comes before any academic one, so a
 * second place in music still sits above a school prize. Within the music
 * awards, the MTNA run leads, highest round down, so the progression reads;
 * then first places; then anything below a first.
 *
 * `kind` marks which side of that split an award falls on. The page draws a
 * hairline where music ends and academics begin, so the two read as groups
 * without a second row of headings.
 *
 * Programs Julian was accepted to rather than awards he won -- the NSO
 * fellowship, Tanglewood -- live in `activities`, not here.
 */
export const awardRecord = [
  {
    year: "2026-2027",
    items: [
      { title: "Winner, Classical Music (Piano), National YoungArts Foundation", level: "National", kind: "music" },
      { title: "Winner, Virginia State, Music Teachers National Association Senior Piano Performance Competition", level: "State", kind: "music" },
    ],
  },
  {
    year: "2025-2026",
    items: [
      { title: "3rd Place, National Finals, Music Teachers National Association Junior Piano Performance Competition", level: "National", kind: "music" },
      { title: "Winner, Southern Division, Music Teachers National Association Junior Piano Performance Competition", level: "Regional", kind: "music" },
      { title: "Winner, Virginia State, Music Teachers National Association Junior Piano Performance Competition", level: "State", kind: "music" },
      { title: "Finalist, From the Top", level: "National", kind: "music" },
      { title: "1st Place, Friday Morning Music Club Piano Competition", level: "Regional", kind: "music" },
      { title: "Distinguished Theory Award, Maryland State Music Teachers Association Music Theory Testing Program", level: "Regional", kind: "music" },
      { title: "1st Place, Young Artist Award Competition, City of Gaithersburg and the Kentlands Community Foundation", level: "Regional", kind: "music" },
      { title: "1st Place, Advanced Group, Maryland State Music Teachers Association Gertrude S. Brown Memorial Piano Concerto Competition", level: "Regional", kind: "music" },
      { title: "AP Scholar with Distinction, College Board", level: "National", kind: "academic" },
      { title: "School Recognition Award, College Board National Recognition Program", level: "National", kind: "academic" },
      { title: "Gold Medal, Level IV, National Spanish Examinations, American Association of Teachers of Spanish and Portuguese", level: "National", kind: "academic" },
      { title: "Academic Excellence in Honors Chemistry, Langley High School", level: "School", kind: "academic" },
    ],
  },
  {
    year: "2024-2025",
    items: [
      { title: "Alternate (2nd Place), Eastern Division, Music Teachers National Association Junior Piano Performance Competition", level: "Regional", kind: "music" },
      { title: "Winner, Maryland State, Music Teachers National Association Junior Piano Performance Competition", level: "State", kind: "music" },
      { title: "1st Place, High School Division, Maryland State Music Teachers Association Elizabeth R. Davis Memorial Piano Competition", level: "Regional", kind: "music" },
      { title: "1st Place, Montgomery County Music Teachers Association Evelyn Swarthout and Patrick Hayes Competition for Piano", level: "Regional", kind: "music" },
      { title: "1st Place, Maryland State Music Teachers Association Miriam Shields Gottlieb Memorial Piano Competition", level: "Regional", kind: "music" },
      { title: "1st Place, Bland Music Scholarship Competition, Lions of Virginia Bland Music Scholarship Foundation", level: "State", kind: "music" },
      { title: "Advanced and Senior Theory Awards, Maryland State Music Teachers Association Music Theory Testing Program", level: "Regional", kind: "music" },
      { title: "2nd Place, Thomas F. Hulbert International Piano Competition, William Knabe Piano Institute", level: "International", kind: "music" },
      { title: "Gold Medal, Level III, National Spanish Examinations, American Association of Teachers of Spanish and Portuguese", level: "National", kind: "academic" },
      { title: "Academic Excellence in Spanish III, Langley High School", level: "School", kind: "academic" },
    ],
  },
  {
    year: "2023-2024",
    items: [
      { title: "Grand Prix across all six age categories (up to 10, 11-14, 15-17, 18-20, 21-24, and 25 and over), II International Competition of Pianists Named After Maria and Nataliya Yeshchenko", level: "International", kind: "music" },
      { title: "Winner, Maryland State, Music Teachers National Association Junior Piano Performance Competition", level: "State", kind: "music" },
      { title: "1st Place, Maryland State Music Teachers Association Doris Chase Sonata Competition", level: "Regional", kind: "music" },
      { title: "1st Place, Intermediate Group, Maryland State Music Teachers Association Gertrude S. Brown Memorial Piano Concerto Competition", level: "Regional", kind: "music" },
    ],
  },
  {
    year: "2022-2023",
    items: [
      { title: "1st Place, Junior Piano Division, Asian American Music Society International Music Competition", level: "International", kind: "music" },
      { title: "1st Place, Maryland State Music Teachers Association Miriam Shields Gottlieb Memorial Piano Competition", level: "Regional", kind: "music" },
      { title: "1st Place, Washington Music Teachers Association Viola M. Hartman Piano Performance Awards", level: "Regional", kind: "music" },
      { title: "2nd Place, Thomas F. Hulbert International Piano Competition, William Knabe Piano Institute", level: "International", kind: "music" },
      { title: "Semi-Finalist, Concours Algoréa, Animath and France-ioi", level: "International", kind: "academic" },
      { title: "Quarter-Finalist, Concours Alkindi, Animath and France-ioi", level: "International", kind: "academic" },
    ],
  },
  {
    year: "2021-2022",
    items: [
      { title: "First Prize and Steinway & Sons Special Award for Best Performance of a Romantic Piece, Junior 1 Division, Kaufman Music Center International Youth Piano Competition", level: "International", kind: "music" },
      { title: "1st Place and Audience Award, 51st Annual Joseph and Goldie Feder Memorial String Competition, Washington Performing Arts", level: "Regional", kind: "music" },
      { title: "1st Place, Junior II Group, Maryland State Music Teachers Association Gertrude S. Brown Memorial Piano Concerto Competition", level: "Regional", kind: "music" },
      { title: "Semi-Finalist, Concours Algoréa, Animath and France-ioi", level: "International", kind: "academic" },
    ],
  },
  {
    year: "2019-2020",
    items: [
      { title: "1st Place, Northern Virginia Music Teachers Association Robert Spencer Piano Concerto Competition", level: "Regional", kind: "music" },
    ],
  },
];

/** Halls Julian has played. */
/**
 * Where he has played. `photo` is shown beside the row on hover (wide screens). For now
 * these are freely licensed photos from Wikimedia Commons, credited as their licences ask,
 * until his own replace them. Harris Theatre has none yet: no photo of that building on
 * Commons could be confirmed.
 */
export type Venue = {
  name: string;
  city: string;
  photo?: { src: string; alt: string; credit: string };
};

export const venues: Venue[] = [
  {
    name: "The Kennedy Center", city: "Washington, DC",
    photo: { src: "/venues/kennedy.webp", alt: "The Kennedy Center on the Potomac", credit: "Carol M. Highsmith, Library of Congress (public domain)" },
  },
  {
    name: "Merkin Hall", city: "New York, New York",
    photo: { src: "/venues/merkin.webp", alt: "Kaufman Music Center, home of Merkin Hall, from the street", credit: "Ajay Suresh, Wikimedia Commons, CC BY 4.0" },
  },
  {
    name: "Linehan Concert Hall", city: "Baltimore, Maryland",
    photo: { src: "/venues/linehan.webp", alt: "UMBC's Performing Arts and Humanities Building, home of Linehan Concert Hall", credit: "Scott218, Wikimedia Commons, CC BY-SA 4.0" },
  },
  {
    name: "The Beethoven House", city: "Bonn, Germany",
    photo: { src: "/venues/beethoven.webp", alt: "The Beethoven House on Bonngasse", credit: "Thomas Wolf, www.foto-tw.de, Wikimedia Commons, CC BY-SA 3.0 DE" },
  },
  { name: "Harris Theatre", city: "Fairfax, Virginia" },
];

export const activities = [
  {
    period: "Summer 2026",
    title: "Young Artists Piano Program",
    org: "Boston University Tanglewood Institute",
    description:
      "Selective summer program for pre-college pianists at Tanglewood, the Boston Symphony's summer home.",
  },
  {
    period: "2025-present",
    title: "Youth Fellow, Chamber Music Program",
    org: "National Symphony Orchestra",
    description:
      "Performance-oriented training program for serious pre-college musicians, coached by NSO players.",
  },
  {
    period: "2026",
    title: "Featured Artist, Daily Joy",
    org: "NPR",
    description:
      "Featured as a performing artist on NPR's short daily music program.",
  },
  {
    period: "Summer 2024-present",
    title: "Chief Intern",
    org: "Tacy Foundation",
    description:
      "Non-profit that supports elderly and hospitalized people through music. I perform regularly at senior assisted living centers and help coordinate other student musicians.",
  },
  {
    period: "2024-present",
    title: "Reporter",
    org: "The Saxon Scope, Langley High School",
    description:
      "I write opinion and reviews for Langley's student newspaper.",
  },
  {
    period: "2025-present",
    title: "Runner",
    org: "Cross Country, Langley High School",
    description: "Two seasons of cross country.",
  },
  {
    period: "2024-present",
    title: "Member",
    org: "Latin Club, Langley High School",
    description: "Member since freshman year.",
  },
];

/**
 * Each language as its own dictionary would define it: the headword and the line in that
 * language, with an English version for the Translate button.
 */
export const languages = [
  {
    name: "English", level: "Native", lang: "en", word: "English",
    def: "A West Germanic language that began in England and is now spoken around the world.",
    en: "A West Germanic language that began in England and is now spoken around the world.",
  },
  {
    name: "Chinese", level: "Native", lang: "zh-Hans", word: "中文",
    def: "汉藏语系的一种语言，是中国的通用语言，母语使用者人数居世界首位。",
    en: "A Sino-Tibetan language, the common language of China, with more native speakers than any other language in the world.",
  },
  {
    name: "French", level: "Bilingual", lang: "fr", word: "français",
    def: "Langue romane issue du latin, parlée en France, en Belgique, en Suisse, au Canada et dans une grande partie de l’Afrique.",
    en: "A Romance language descended from Latin, spoken in France, Belgium, Switzerland, Canada and much of Africa.",
  },
  {
    name: "Spanish", level: "Fluent", lang: "es", word: "español",
    def: "Lengua romance procedente del latín, hablada en España y en gran parte de América.",
    en: "A Romance language that comes from Latin, spoken in Spain and much of the Americas.",
  },
  {
    name: "German", level: "Functional", lang: "de", word: "Deutsch",
    def: "Westgermanische Sprache, die in Deutschland, Österreich, der Schweiz und Liechtenstein gesprochen wird.",
    en: "A West Germanic language spoken in Germany, Austria, Switzerland and Liechtenstein.",
  },
  {
    name: "Italian", level: "Functional", lang: "it", word: "italiano",
    def: "Lingua romanza derivata dal latino, parlata in Italia, in Svizzera, a San Marino e nella Città del Vaticano.",
    en: "A Romance language derived from Latin, spoken in Italy, Switzerland, San Marino and Vatican City.",
  },
];

/**
 * Every performance, for the /performances/ page, which plays them without YouTube so it
 * works in China too. Each one is an HLS stream (720p) kept on this same address in one of
 * two video-only repos, github.com/yuzhe-chen/performances-1 and -2 (GitHub Pages allows
 * about 1 GB a site). How to add one: ~/Cursor/piano-performances/README.md.
 * Newest first. `id` is the YouTube id each was copied from.
 */
const R1 = "/performances-1/v/";
const R2 = "/performances-2/v/";
export const allPerformances: { id: string; repo: string; title: string; detail: string }[] = [
  { id: "1zAiNsJ299I", repo: R1, title: "Scriabin: Fantasy in B Minor, Op. 28", detail: "December 2026" },
  { id: "utLDZ7x32zg", repo: R1, title: "Carl Vine: Piano Sonata No. 1, II. Leggiero e legato", detail: "2026" },
  { id: "WsP83oUKgPI", repo: R1, title: "Rameau: Suite in D, RCT 3: Les Tendres Plaintes, La Joyeuse, Les Cyclopes", detail: "2026" },
  { id: "5ywrVZQfgHY", repo: R1, title: "Beethoven: Sonata in G Major, Op. 31 No. 1, III. Rondo: Allegretto", detail: "2026" },
  { id: "oIhgrqslOSg", repo: R1, title: "Beethoven: Sonata No. 2 in A Major, Op. 2, I.", detail: "2026" },
  { id: "uJj1ILA2h2M", repo: R1, title: "Chopin: Nocturne in E Major, Op. 62 No. 2", detail: "2026" },
  { id: "l0RulP09X_k", repo: R1, title: "Chopin: Étude Op. 10 No. 4", detail: "2026" },
  { id: "FhvyzatlO8I", repo: R1, title: "Scriabin: Fantasy in B Minor, Op. 28", detail: "October 2026" },
  { id: "raeMZPmu_Zs", repo: R1, title: "Bohdan Reshetilov: Prelude No. 5 in F-sharp Minor", detail: "2026" },
  { id: "6zPwgr40SmE", repo: R1, title: "Horowitz: Variations on Themes from Bizet's Carmen", detail: "2026" },
  { id: "x-QbMrCqPxw", repo: R1, title: "Liszt: Spanish Rhapsody, S. 254", detail: "2025" },
  { id: "uzMtMw8RKIE", repo: R1, title: "Schumann: Variations on the Name “Abegg”, Op. 1", detail: "Thomas F. Hulbert International Piano Competition, 2025" },
  { id: "zOJ_GQH1Jgc", repo: R1, title: "Bach, Schumann and Chopin", detail: "Robert Schumann Competition, 2025" },
  { id: "PaSdOCcpubU", repo: R1, title: "Schumann: Variations on the Name “Abegg”, Op. 1", detail: "2024" },
  { id: "b-uOBh1JqaM", repo: R1, title: "Ravel: Jeux d'eau", detail: "2024" },
  { id: "I6a373WSBkM", repo: R1, title: "Bach: Partita No. 2 in C Minor, BWV 826, VI. Capriccio", detail: "2024" },
  { id: "wspHZ4fjA5w", repo: R1, title: "Ihor Shamo: Romanian", detail: "2024" },
  { id: "tDUKPhlZDD0", repo: R2, title: "Mozart: Piano Concerto in C Major, K. 467, I.", detail: "With the New England Youth Ensemble, MSMTA Concerto Competition winners' recital, 2024" },
  { id: "-BIXGYWnRZk", repo: R2, title: "Bach: Partita No. 2 in C Minor, BWV 826, I. Sinfonia", detail: "2023" },
  { id: "TzkvXuReu8E", repo: R2, title: "Bach: Partita No. 2 in C Minor, BWV 826, V. Rondeaux", detail: "2023" },
  { id: "Bl4eJK3Tuss", repo: R2, title: "Ned Rorem: Toccata", detail: "2023" },
  { id: "gwLM3SvrNyI", repo: R2, title: "Chopin: Rondo à la Mazur in F Major, Op. 5", detail: "2023" },
  { id: "Hl0tmW6B0GI", repo: R2, title: "Liszt: Concert Étude No. 2, “La Leggierezza”, S. 144", detail: "Thomas F. Hulbert International Piano Competition, final round, 2023" },
  { id: "t1DFYbRmqq4", repo: R2, title: "Chopin: Waltz in A-flat Major, Op. 42", detail: "Saint Mark's Presbyterian Church, December 2022" },
  { id: "K52sT2QkNFg", repo: R2, title: "Kaufman International Youth Piano Competition, final round", detail: "First Prize and Steinway & Sons Award, 2022" },
  { id: "qDuIQblVQIw", repo: R2, title: "Kaufman International Youth Piano Competition, semi-final", detail: "Bach, Mendelssohn and Villa-Lobos, 2022" },
  { id: "Hw2zA-s8dVU", repo: R2, title: "Mozart: Concerto in G Major, K. 41, III.", detail: "With the New England Youth Ensemble, February 2022" },
  { id: "lt1kutD7nsI", repo: R2, title: "Berkovich: Variations on a Theme by Paganini", detail: "Saint Mark's Presbyterian Church, December 2021" },
];

/**
 * Performances. Add the 11-character ID from a YouTube URL. For
 * youtube.com/watch?v=dQw4w9WgXcQ the id is "dQw4w9WgXcQ".
 * Order them yourself; put the strongest playing first, not the newest.
 */
export const videos: {
  id: string;
  title: string;
  detail?: string;
}[] = [
  // Newest and hardest first. The Kaufman final stays last because it's the
  // video evidence for a first prize listed above, not because of its views.
  {
    id: "FhvyzatlO8I",
    title: "Scriabin: Fantasy in B Minor, Op. 28",
    detail: "2026",
  },
  {
    id: "l-7YvRzPta8",
    title: "Liszt: Spanish Rhapsody, S. 254",
    detail: "From the Top, NPR's Daily Joy, 2026",
  },
  {
    id: "b-uOBh1JqaM",
    title: "Ravel: Jeux d'eau",
    detail: "2024",
  },
  {
    id: "zOJ_GQH1Jgc",
    title: "Bach, Schumann and Chopin",
    detail: "Robert Schumann Competition, 2025",
  },
  {
    id: "uzMtMw8RKIE",
    title: "Schumann: Variations on the Name “Abegg”, Op. 1",
    detail: "Thomas F. Hulbert International Piano Competition, 2025",
  },
  {
    id: "K52sT2QkNFg",
    title: "Kaufman International Youth Piano Competition, Final Round",
    detail: "First Prize and Steinway & Sons Award, 2022",
  },
];

/** Empty for now. These sections hide themselves until you add something. */
export const writing: {
  year: string;
  title: string;
  where: string;
  href?: string;
}[] = [];
