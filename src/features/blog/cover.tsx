import Image, { type StaticImageData } from "next/image";
import type { Article } from "@/lib/blog";

type CoverProps = {
  article: Article;
  sizes: string;
  /** Set at the top of an article, so the photo isn't loaded lazily. */
  first?: boolean;
  className?: string;
};

/** An article's photo. */
export async function Cover({ article, sizes, first, className = "" }: CoverProps) {
  const { default: photo }: { default: StaticImageData } = await import(
    `@/assets/blog/${article.slug}.jpg`
  );
  return (
    <div className={`aspect-[4/3] overflow-hidden rounded-[14px] ${className}`}>
      <Image
        src={photo}
        alt={article.photo.alt}
        sizes={sizes}
        placeholder="blur"
        preload={first}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
