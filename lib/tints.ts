import path from "node:path";

/**
 * A project card takes the colour of its own screenshot: the average of the
 * picture's lower part, where the image fades into the card, so the fade has
 * nothing harsh to cross. Read at build time from the file in public/, so a
 * new screenshot brings its own colour with it.
 *
 * The tint is nudged toward black or white only as far as it takes for the
 * card's text to read (at least 7:1 for the title colour against it).
 */
export type Tint = { bg: string; ink: "light" | "dark" };

const INK = { dark: [29, 29, 31], light: [245, 245, 247] } as const; // --ink-dark, --ink-light
/** The fade runs over the lower 42% of the picture (see .fade-img). */
const FADE_FROM = 0.58;

const cache = new Map<string, Promise<Tint | null>>();

export function tintOf(src: string): Promise<Tint | null> {
  let t = cache.get(src);
  if (!t) {
    t = compute(src);
    cache.set(src, t);
  }
  return t;
}

/** Every project's tint by slug, for the cards and the gallery. */
export async function tintsFor(list: { slug: string; tint?: string; shots: { src: string }[] }[]) {
  const pairs = await Promise.all(list.map(async (p) => [p.slug, p.tint ? fromHex(p.tint) : p.shots[0] ? await tintOf(p.shots[0].src) : null] as const));
  return Object.fromEntries(pairs) as Record<string, Tint | null>;
}

async function compute(src: string): Promise<Tint | null> {
  try {
    const sharp = (await import("sharp")).default;
    const file = path.join(process.cwd(), "public", src);
    const { width = 0, height = 0 } = await sharp(file).metadata();
    if (!width || !height) return null;
    const top = Math.round(height * FADE_FROM);
    const { channels } = await sharp(file).extract({ left: 0, top, width, height: height - top }).stats();
    return readable(channels.slice(0, 3).map((c) => c.mean));
  } catch {
    return null; // no image library or no file: the card keeps the plain card colour
  }
}

/** A colour given by the project itself (its own design token), with the ink that reads on it. */
function fromHex(h: string): Tint {
  const n = parseInt(h.replace("#", ""), 16);
  return readable([(n >> 16) & 255, (n >> 8) & 255, n & 255]);
}

/** Dark or light ink for this ground, and the ground nudged only as far as the title needs to read at 7:1. */
function readable(c: number[]): Tint {
  let rgb = c;
  const ink = luminance(rgb) > 0.32 ? "dark" : "light";
  const toward = ink === "dark" ? [255, 255, 255] : [0, 0, 0];
  for (let k = 0; k < 20 && contrast(rgb, [...INK[ink]]) < 7; k++) rgb = rgb.map((v, i) => v + (toward[i] - v) * 0.08);
  return { bg: hex(rgb), ink };
}

function luminance([r, g, b]: number[]) {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a: number[], b: number[]) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
const hex = (rgb: number[]) => `#${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
