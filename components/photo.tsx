import { Img } from "@/components/img";
import { places } from "@/lib/photos";

/**
 * One of his photographs from public/photos, at two widths. `shape` is how it is shown:
 * a small 4:3 tile in a grid, a divider or part of a collage; the frame crops it. Pointed
 * at, it dims and says where it was taken (lib/photos.ts).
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
  const place = places[name];
  return (
    <figure className="ph">
      <Img
        src={`/photos/${name}-1600.webp`}
        srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1600.webp 1600w`}
        sizes={sizes}
        alt={alt}
        width={1600}
        height={1200}
      />
      {place && <figcaption className="ph-cap">{place}</figcaption>}
    </figure>
  );
}
