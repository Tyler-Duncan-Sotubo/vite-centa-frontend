import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { type Article, TOPICS } from "@/lib/blog";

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

const photo = async (slug: string) => {
  const file = await readFile(join(process.cwd(), "src/assets/blog", `${slug}.jpg`));
  return `data:image/jpeg;base64,${file.toString("base64")}`;
};

/** An article's picture for shared links: its title, beside its photo. */
export async function sharePicture({ slug, title, topic }: Article) {
  const { tint } = TOPICS[topic];
  const picture = new ImageResponse(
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
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image can't be used in here */}
      <img
        src={await photo(slug)}
        alt=""
        width={448}
        height={630}
        style={{ objectFit: "cover" }}
      />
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
  // As a PNG, a photo makes this too heavy for WhatsApp, which then shows no picture at all.
  const small = await sharp(await picture.arrayBuffer()).jpeg({ quality: 82 }).toBuffer();
  return new Response(new Uint8Array(small), { headers: { "Content-Type": "image/jpeg" } });
}
