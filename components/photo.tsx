import { Img } from "@/components/img";

/**
 * One of his photographs from public/photos, at two widths. `shape` is how it is shown:
 * a small 4:3 tile in a grid, or the picture beside a page's title. The frame crops it.
 */
export function Photo({
  name,
  alt,
  sizes = "(min-width: 900px) 260px, 50vw",
}: {
  name: string;
  alt: string;
  sizes?: string;
}) {
  return (
    <Img
      src={`/photos/${name}-1600.webp`}
      srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={1200}
    />
  );
}
