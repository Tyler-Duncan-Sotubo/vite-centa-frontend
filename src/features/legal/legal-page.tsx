import type { ReactNode } from "react";
import { Section } from "@/components/ui/section";
import { H1 } from "@/components/ui/type";
import { slugify } from "@/lib/slug";

type Props = {
  title: string;
  /** Our own words, kept as HTML in this folder. Never pass anything a visitor wrote. */
  parts: { title: string; html: string }[];
  children?: ReactNode;
};

const PROSE =
  "text-[17px] leading-[1.6] text-ink-2 [&_a]:font-semibold [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-2 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_strong]:text-ink [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6";

export function LegalPage({ title, parts, children }: Props) {
  return (
    <>
      <section className="section hero bg-ice pb-16">
        <div className="wrap">
          <H1>{title}</H1>
        </div>
      </section>
      <Section className="pt-16">
        <div className="flex flex-wrap items-start gap-x-20 gap-y-10">
          <nav aria-label="On this page" className="flex-[1_1_240px]">
            <p className="mb-2 font-semibold">On this page</p>
            <ul>
              {parts.map((part) => (
                <li key={part.title}>
                  <a
                    href={`#${slugify(part.title)}`}
                    className="block py-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                  >
                    {part.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 max-w-[720px] flex-[3_1_min(560px,100%)]">
            {children && <div className={`mb-10 ${PROSE}`}>{children}</div>}
            {parts.map((part) => (
              <section key={part.title} id={slugify(part.title)} className="mb-10">
                <h2 className="h3 mb-3">{part.title}</h2>
                <div className={PROSE} dangerouslySetInnerHTML={{ __html: part.html }} />
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
