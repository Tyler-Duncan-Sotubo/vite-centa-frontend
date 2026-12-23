import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/site/structured-data";
import { ArticlePage } from "@/features/blog/article-page";
import { TopicPage } from "@/features/blog/blog-list";
import { ARTICLES, TOPIC_LIST, articleHref, articlePicture } from "@/lib/blog";
import { articleFacts } from "@/lib/facts";

type Props = { params: Promise<{ slug: string }> };

/** Topics and articles share an address, so /blog/hiring is a list and /blog/probation-period-nigeria is a page. */
export const dynamicParams = false;

export const generateStaticParams = () =>
  [...TOPIC_LIST, ...ARTICLES].map(({ slug }) => ({ slug }));

const findTopic = (slug: string) => TOPIC_LIST.find((topic) => topic.slug === slug);
const findArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (article) {
    return {
      // No "| CentaHR" on the end, so the whole title fits in search results.
      title: { absolute: article.searchTitle ?? article.title },
      description: article.description,
      alternates: { canonical: articleHref(slug) },
      // Replaces the site's own block whole, picture included.
      openGraph: {
        title: article.title,
        url: articleHref(slug),
        siteName: "CentaHR",
        type: "article",
        locale: "en_NG",
        publishedTime: article.published,
        modifiedTime: article.updated ?? article.published,
        images: [{ url: articlePicture(slug), width: 1200, height: 630 }],
      },
    };
  }
  const topic = findTopic(slug);
  return {
    title: topic && `${topic.title}: guides for employers`,
    description: topic?.text,
    alternates: { canonical: articleHref(slug) },
  };
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;

  const topic = findTopic(slug);
  if (topic) return <TopicPage topic={topic} />;

  const article = findArticle(slug);
  if (!article) notFound();
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  return (
    <>
      <StructuredData facts={articleFacts(article)} />
      <ArticlePage article={article}>
        <Body />
      </ArticlePage>
    </>
  );
}
