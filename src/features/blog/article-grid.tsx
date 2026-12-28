import Link from "next/link";
import { type Article, articleHref } from "@/lib/blog";
import { Cover } from "./cover";

type CardProps = {
  article: Article;
  wide?: boolean;
  level: "h2" | "h3";
  className: string;
};

function Card({ article, wide, level: Heading, className }: CardProps) {
  return (
    <article
      data-rise
      className={`group relative flex flex-col gap-x-14 gap-y-5 ${wide ? "lg:flex-row lg:items-center" : ""} ${className}`}
    >
      <Cover
        article={article}
        sizes={
          wide
            ? "(max-width: 1024px) 92vw, 620px"
            : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
        }
        className={wide ? "lg:w-1/2" : ""}
      />
      <div className={`flex flex-col items-start gap-2.5 ${wide ? "lg:w-1/2" : ""}`}>
        <Heading className={wide ? "h2" : "h3"}>
          <Link
            href={articleHref(article.slug)}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="copy-small max-w-[58ch] text-ink-2">{article.description}</p>
      </div>
    </article>
  );
}

type GridProps = {
  articles: Article[];
  /** h3 when the grid sits under a heading of its own. */
  level?: "h2" | "h3";
};

/**
 * Rows of three. Whatever doesn't divide by three goes first and gets bigger, so there is never
 * a gap at the end: nine articles are three rows, ten are one big one and three rows.
 */
export function ArticleGrid({ articles, level = "h2" }: GridProps) {
  const big = articles.length % 3;
  const small = articles.length - big;
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-6">
      {articles.map((article, i) => {
        // Between phones and laptops the small ones sit in pairs, and an odd one out takes a row.
        const odd = small % 2 === 1 && i === articles.length - 1;
        const span = i < big ? (big === 1 ? "sm:col-span-6" : "sm:col-span-3") : "";
        return (
          <Card
            key={article.slug}
            article={article}
            wide={big === 1 && i === 0}
            level={level}
            className={span || `${odd ? "sm:col-span-6" : "sm:col-span-3"} lg:col-span-2`}
          />
        );
      })}
    </div>
  );
}
