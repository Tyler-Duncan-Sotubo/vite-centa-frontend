import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { Section } from "@/components/ui/section";
import { H1, H2, Text } from "@/components/ui/type";
import { TOPIC_LIST, type Topic, articleHref, articlesOn } from "@/lib/blog";
import { ArticleGrid } from "./article-grid";

const PLACES = [
  { name: "All guides", href: "/blog" },
  ...TOPIC_LIST.map(({ name, slug }) => ({ name, href: articleHref(slug) })),
];

const LINK = "font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]";

function Hero({ title, text, topic }: { title: string; text: string; topic?: Topic }) {
  const here = topic ? articleHref(topic.slug) : "/blog";
  return (
    <section
      className="section hero pb-16"
      style={{ background: topic?.tint ?? "var(--color-mist)" }}
    >
      <div className="wrap">
        <div className="head">
          <H1 width={920}>{title}</H1>
          <Text width="40ch" color={topic?.tintInk}>
            {text}
          </Text>
        </div>
        <nav aria-label="Blog topics">
          <ul className="flex flex-wrap gap-2">
            {PLACES.map(({ name, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={href === here ? "page" : undefined}
                  className="option inline-flex items-center bg-white transition-colors hover:bg-ink hover:text-white aria-[current=page]:bg-ink aria-[current=page]:text-white"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/** One topic on the front page: three guides with covers, then the rest by name. */
function TopicSection({ topic }: { topic: Topic }) {
  const articles = articlesOn(topic);
  const rest = articles.slice(3);
  return (
    <section aria-labelledby={topic.slug} className="border-t border-line pt-14 first:border-0 first:pt-0">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <H2 id={topic.slug}>{topic.name}</H2>
        <Link href={articleHref(topic.slug)} className={LINK}>
          All {articles.length} {topic.name.toLowerCase()} guides
        </Link>
      </div>
      <ArticleGrid articles={articles.slice(0, 3)} level="h3" />
      {rest.length > 0 && (
        <ul className="mt-12 grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map(({ slug, title }) => (
            <li key={slug}>
              <Link
                href={articleHref(slug)}
                className="block py-2.5 font-semibold leading-snug underline-offset-4 hover:underline"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** The front page of the blog: every guide, by topic. */
export function BlogHome({ title, text }: { title: string; text: string }) {
  return (
    <>
      <Hero title={title} text={text} />
      <Section className="pt-16">
        <div className="flex flex-col gap-16">
          {TOPIC_LIST.map((topic) => (
            <TopicSection key={topic.slug} topic={topic} />
          ))}
        </div>
      </Section>
      <Closing title="Let CentaHR keep track of the rules" />
    </>
  );
}

/** Everything on one topic. */
export function TopicPage({ topic }: { topic: Topic }) {
  return (
    <>
      <Hero title={topic.title} text={topic.text} topic={topic} />
      <Section className="pt-16">
        <ArticleGrid articles={articlesOn(topic)} />
      </Section>
      <Closing title="Let CentaHR keep track of the rules" />
    </>
  );
}
