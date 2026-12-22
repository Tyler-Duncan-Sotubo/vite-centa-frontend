import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TryAndDemo } from "@/components/ui/cta";
import { H1, Text } from "@/components/ui/type";
import { SUPPORT_EMAIL } from "@/lib/site";
import { UNFINISHED } from "@/lib/unfinished";

type Props = { params: Promise<{ slug: string[] }> };

/** Anything that isn't on the list is a real 404. */
export const dynamicParams = false;

export const generateStaticParams = () =>
  Object.keys(UNFINISHED).map((path) => ({ slug: path.split("/") }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: UNFINISHED[slug.join("/")], robots: { index: false } };
}

export default async function UnfinishedPage({ params }: Props) {
  const { slug } = await params;
  const title = UNFINISHED[slug.join("/")];
  if (!title) notFound();
  return (
    <section className="section hero bg-ice">
      <div className="wrap stack gap-7">
        <H1>{title}</H1>
        <Text width="48ch">
          We’re still writing this page. Until it’s ready, email{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="font-semibold text-teal underline underline-offset-4"
          >
            {SUPPORT_EMAIL}
          </a>{" "}
          or book a demo and we’ll answer your questions.
        </Text>
        <TryAndDemo />
      </div>
    </section>
  );
}
