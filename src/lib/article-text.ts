import { readFile } from "node:fs/promises";
import path from "node:path";

const WORDS_A_MINUTE = 220;

/** The headings and reading time of an article, read from its file when the site is built. */
export async function articleText(slug: string) {
  const file = path.join(process.cwd(), "src/content/blog", `${slug}.mdx`);
  const text = await readFile(file, "utf8");
  return {
    headings: [...text.matchAll(/^## (.+)$/gm)].map(([, heading]) => heading.trim()),
    minutes: Math.max(1, Math.round(text.split(/\s+/).length / WORDS_A_MINUTE)),
  };
}
