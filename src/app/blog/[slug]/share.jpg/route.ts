import { sharePicture } from "@/features/blog/share-picture";
import { ARTICLES } from "@/lib/blog";

/** Every article's picture is made once, when the site is built. */
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));

const findArticle = (slug: string) => ARTICLES.find((article) => article.slug === slug);

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const article = findArticle((await params).slug);
  return article ? sharePicture(article) : new Response(null, { status: 404 });
}
