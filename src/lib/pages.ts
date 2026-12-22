import { ARTICLES, TOPIC_LIST, articleHref, articlesOn } from "./blog.ts";
import { PRODUCT_LIST } from "./products.ts";
import { SOLUTION_LIST } from "./solutions.ts";

type Page = {
  path: string;
  /** The day its words last changed. Left out where we don't keep track, because search engines stop believing a date that's wrong. */
  changed?: string;
};

const lastChange = (articles: typeof ARTICLES) =>
  articles.map(({ published, updated }) => updated ?? published).sort().at(-1);

/** Every page search engines should list. The sitemap is made from this. */
export const PAGES: Page[] = [
  { path: "/" },
  { path: "/pricing" },
  ...PRODUCT_LIST.map(({ href }) => ({ path: href })),
  { path: "/integrations" },
  ...SOLUTION_LIST.map(({ href }) => ({ path: href })),
  { path: "/blog", changed: lastChange(ARTICLES) },
  ...TOPIC_LIST.map((topic) => ({
    path: articleHref(topic.slug),
    changed: lastChange(articlesOn(topic)),
  })),
  ...ARTICLES.map((article) => ({
    path: articleHref(article.slug),
    changed: lastChange([article]),
  })),
  { path: "/about" },
  { path: "/contact" },
  { path: "/terms" },
  { path: "/privacy-policy" },
  { path: "/data-protection" },
];
