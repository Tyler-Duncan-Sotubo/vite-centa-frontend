import { HIRING } from "./articles/hiring.ts";
import { LEAVE } from "./articles/leave.ts";
import { PAYROLL } from "./articles/payroll.ts";
import { PEOPLE } from "./articles/people.ts";
import type { ProductKey } from "./products.ts";

/**
 * Every article on the blog. To add one: write src/content/blog/<slug>.mdx, then describe it in
 * its topic's file in ./articles. The first three in each file are the ones the front page shows.
 * Name and title it the way someone would search for it. The list, topic pages, sitemap and
 * "Read next" all follow.
 */

export type TopicKey = "payroll" | "leave" | "hiring" | "people";

export type Topic = {
  name: string;
  slug: string;
  /** The topic page's heading, which is also its title in search results. */
  title: string;
  text: string;
  /** Cover and page background, and the text colour that reads well on it. */
  tint: string;
  tintInk: string;
};

export const TOPICS: Record<TopicKey, Topic> = {
  payroll: {
    name: "Payroll and tax",
    slug: "payroll-and-tax",
    title: "Payroll and tax in Nigeria",
    text: "PAYE, pension, minimum wage and final pay: what to work out, what to deduct and when it’s due.",
    tint: "#dcecee",
    tintInk: "#35505a",
  },
  leave: {
    name: "Leave and absence",
    slug: "leave-and-absence",
    title: "Leave and absence in Nigeria",
    text: "Annual, sick, maternity and paternity leave: what the law gives people, and what you can add.",
    tint: "#ece8ff",
    tintInk: "#463d72",
  },
  hiring: {
    name: "Hiring",
    slug: "hiring",
    title: "Hiring in Nigeria",
    text: "Job adverts, interviews, offer letters and contracts, with samples you can copy.",
    tint: "#dcf1e4",
    tintInk: "#2c5040",
  },
  people: {
    name: "Managing people",
    slug: "managing-people",
    title: "Managing people in Nigeria",
    text: "Probation, appraisals, queries and termination, done fairly and within the law.",
    tint: "#ffedc4",
    tintInk: "#5a4310",
  },
};

export const TOPIC_LIST = Object.values(TOPICS);

/** The small drawing on a cover. It shows something true from the article. */
export type Marks =
  | { bars: number[] }
  /** Squares in rows, with the ones that matter filled in, counting from 1. */
  | { squares: number; columns: number; filled: number[]; skip?: number };

export type Article = {
  slug: string;
  topic: TopicKey;
  title: string;
  /** For search results, when the title is too long to fit. Keep it under 62 characters. */
  searchTitle?: string;
  /** For the list and for search results. */
  description: string;
  /** What someone in a hurry needs to know. Opens the article. */
  answer: string;
  published: string;
  updated?: string;
  cover: { fact: string; caption: string; marks: Marks };
  product: { key: ProductKey; text: string };
  sources: [name: string, href: string][];
};

/** What each topic's file says about an article. The topic comes from the file it's in. */
export type Entry = Omit<Article, "topic">;

const inTopic = (topic: TopicKey, entries: Entry[]): Article[] =>
  entries.map((entry) => ({ ...entry, topic }));

/** Newest first. Articles from the same day keep the order of their files. */
export const ARTICLES: Article[] = [
  ...inTopic("payroll", PAYROLL),
  ...inTopic("people", PEOPLE),
  ...inTopic("hiring", HIRING),
  ...inTopic("leave", LEAVE),
].sort((a, b) => b.published.localeCompare(a.published));

export const articlesOn = (topic: Topic) =>
  ARTICLES.filter((article) => TOPICS[article.topic] === topic);

export const articleHref = (slug: string) => `/blog/${slug}`;

/** The picture shown when an article is shared. */
export const articlePicture = (slug: string) => `${articleHref(slug)}/share.png`;

/** The next three on the same topic, going round to the start, so every article gets read. */
export function readNext(article: Article): Article[] {
  const same = articlesOn(TOPICS[article.topic]);
  const from = same.indexOf(article);
  return [1, 2, 3].map((step) => same[(from + step) % same.length]);
}

/** "21 December 2026" */
export const sayDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
