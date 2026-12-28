import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Closing } from "@/components/site/closing";
import { Section } from "@/components/ui/section";
import { H2 } from "@/components/ui/type";
import { type Article, TOPICS, readNext, sayDate } from "@/lib/blog";
import { articleText } from "@/lib/article-text";
import { PRODUCTS } from "@/lib/products";
import { slugify } from "@/lib/slug";
import styles from "./article-body.module.css";
import { ArticleGrid } from "./article-grid";
import { Cover } from "./cover";

const LINK = "font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]";

export async function ArticlePage({ article, children }: { article: Article; children: ReactNode }) {
  const { headings, minutes } = await articleText(article.slug);
  const topic = TOPICS[article.topic];
  const product = PRODUCTS[article.product.key];
  return (
    <>
      <article style={{ "--tint": topic.tint, "--ink": topic.tintInk } as CSSProperties}>
        <header className="section hero pb-16" style={{ background: topic.tint }}>
          <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="stack gap-6">
              <Link
                href={`/blog/${topic.slug}`}
                className={`text-[16px] ${LINK}`}
                style={{ color: topic.tintInk }}
              >
                {topic.name}
              </Link>
              <h1 className="h1 text-[clamp(36px,3.9vw,60px)]">{article.title}</h1>
              <p className="copy max-w-[56ch] text-[19px] text-ink">{article.answer}</p>
              <p
                className="flex flex-wrap gap-x-7 gap-y-1 text-[16px]"
                style={{ color: topic.tintInk }}
              >
                <span>By the CentaHR team</span>
                <time dateTime={article.updated ?? article.published}>
                  Last reviewed {sayDate(article.updated ?? article.published)}
                </time>
                <span>{minutes} minute read</span>
              </p>
            </div>
            <Cover
              article={article}
              sizes="(max-width: 1024px) 92vw, 520px"
              first
              className="enter"
            />
          </div>
        </header>

        <Section className="pt-16">
          <div
            data-still
            className="grid items-start gap-x-20 gap-y-10 lg:grid-cols-[240px_minmax(0,720px)]"
          >
            <nav aria-label="In this article" className="lg:sticky lg:top-[120px]">
              <p className="mb-2 font-semibold">In this article</p>
              <ul>
                {headings.map((heading) => (
                  <li key={heading}>
                    <a
                      href={`#${slugify(heading)}`}
                      className="block py-1.5 leading-snug text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                    >
                      {heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="min-w-0">
              <div className={styles.body}>{children}</div>

              <div className="mt-16 rounded-[14px] p-8" style={{ background: product.tint }}>
                <p className="h3">In CentaHR</p>
                <p className="copy mt-3 max-w-[56ch]">{article.product.text}</p>
                <p className="mt-4">
                  <Link href={product.href} className={LINK}>
                    See {article.product.key === "app" ? "the phone app" : product.name}
                  </Link>
                </p>
              </div>

              {article.sources.length > 0 && (
                <div className="mt-12 text-[16px] leading-[1.55] text-ink-2">
                  <h2 className="font-semibold text-ink">Where this comes from</h2>
                  <ul className="mt-2">
                    {article.sources.map(([name, href]) => (
                      <li key={href} className="py-1">
                        <a
                          href={href}
                          className="underline underline-offset-4 hover:text-ink hover:decoration-2"
                        >
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-[62ch]">
                    This is general information about Nigerian law on the date above, not legal
                    advice. Talk to a lawyer or tax adviser before you act on a particular case.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Section>
      </article>

      <Section bg="var(--color-mist)">
        <H2 className="mb-12">Read next</H2>
        <ArticleGrid articles={readNext(article)} level="h3" />
      </Section>
      <Closing title="Let CentaHR keep track of the rules" />
    </>
  );
}
