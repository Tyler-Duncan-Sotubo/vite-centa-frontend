import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { type Article, TOPICS } from "@/lib/blog";
import { HEIGHT, WIDTH, shapes } from "./marks";

export const SHARE_SIZE = { width: 1200, height: 630 };

const INK = "#14212b";
const CORAL = "#fe4b60";

/** The picture maker can't read the site's own woff2 files, so it has its own. */
const font = async (file: string, name: string, weight: 500 | 600 | 700) => ({
  name,
  weight,
  data: await readFile(join(process.cwd(), "src/features/blog/fonts", file)),
});

const name = {
  display: "flex",
  fontFamily: "Bricolage",
  fontSize: 46,
  lineHeight: 1,
  letterSpacing: "-0.045em",
} as const;

/** An article's picture for shared links: its title, beside its cover drawn large. */
export async function sharePicture({ title, topic, cover }: Article) {
  const { tint, tintInk } = TOPICS[topic];
  const marks = shapes(cover.marks);
  // A long row runs a little past the drawing's own width, and would be cut off here.
  const across = Math.max(WIDTH, ...marks.map(({ x, width }) => x + width));
  const wide = 344;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Figtree" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 752,
          padding: "58px 48px 56px 64px",
          background: tint,
        }}
      >
        <div style={{ ...name, color: CORAL }}>
          <span style={{ fontWeight: 700 }}>Centa</span>
          <span style={{ fontWeight: 500, color: INK }}>HR</span>
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Bricolage",
            fontWeight: 600,
            fontSize: title.length > 60 ? 62 : title.length > 46 ? 68 : 74,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            textWrap: "balance",
            color: INK,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 448,
          padding: "64px 52px 56px",
          background: tintInk,
          color: tint,
        }}
      >
        <svg
          width={wide}
          height={(wide / across) * HEIGHT}
          viewBox={`0 0 ${across} ${HEIGHT}`}
        >
          {marks.map(({ filled, ...box }, i) => (
            <rect key={i} {...box} rx={0.9} fill={tint} opacity={filled ? 1 : 0.22} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Bricolage",
              fontWeight: 600,
              fontSize: Math.min(100, 620 / cover.fact.length),
              lineHeight: 1,
              letterSpacing: "-0.05em",
              whiteSpace: "nowrap",
            }}
          >
            {cover.fact}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 28,
              lineHeight: 1.3,
              textWrap: "balance",
            }}
          >
            {cover.caption}
          </div>
        </div>
      </div>
    </div>,
    {
      ...SHARE_SIZE,
      fonts: await Promise.all([
        font("figtree-500.ttf", "Figtree", 500),
        font("bricolage-500.ttf", "Bricolage", 500),
        font("bricolage-600.ttf", "Bricolage", 600),
        font("bricolage-700.ttf", "Bricolage", 700),
      ]),
    },
  );
}
