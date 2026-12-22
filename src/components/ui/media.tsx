import Image, { type StaticImageData } from "next/image";

const QUALITY = 85;

type ScreenProps = {
  src: StaticImageData;
  alt: string;
  sizes?: string;
  /** Set on the picture people see first, so it isn't loaded lazily. */
  first?: boolean;
  className?: string;
};

/** A whole dashboard page. */
export function Screen({
  src,
  alt,
  sizes = "(max-width: 1400px) 92vw, 1240px",
  first,
  className = "screen",
}: ScreenProps) {
  return (
    <Image src={src} alt={alt} sizes={sizes} quality={QUALITY} preload={first} className={className} />
  );
}

/** Dashboard pictures were taken at this width, so crops are given in the same units. */
const SHOT_WIDTH = 1360;
const SHOT_HEIGHT = 850;

type CropProps = {
  src: StaticImageData;
  alt: string;
  /** Left, top, right and bottom edges, on a 1360 × 850 page. */
  box: [number, number, number, number];
};

/** Part of a dashboard page, without the menus around it. */
export function Crop({ src, alt, box: [left, top, right, bottom] }: CropProps) {
  const width = right - left;
  const height = bottom - top;
  const scale = SHOT_WIDTH / width;
  return (
    <div className="crop" style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={src}
        alt={alt}
        quality={QUALITY}
        sizes={`(max-width: 960px) ${Math.round(92 * scale)}vw, ${Math.round(860 * scale)}px`}
        style={{
          width: `${scale * 100}%`,
          aspectRatio: `${SHOT_WIDTH} / ${SHOT_HEIGHT}`,
          left: `${(-100 * left) / width}%`,
          top: `${(-100 * top) / height}%`,
        }}
      />
    </div>
  );
}

type HandsetProps = {
  src: StaticImageData;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  first?: boolean;
};

/** A screen of the phone app, in a phone. */
export function Handset({ src, alt, className = "", style, first }: HandsetProps) {
  return (
    <div className={`handset ${className}`} style={style}>
      <Image src={src} alt={alt} sizes="330px" quality={QUALITY} preload={first} />
    </div>
  );
}
