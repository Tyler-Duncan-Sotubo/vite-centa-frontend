import Link from "next/link";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { PRODUCTS, type ProductKey } from "@/lib/products";

type FeaturesProps = {
  title: string;
  /** Which plan it comes with. */
  plan: string;
  items: [name: string, detail: string][];
};

export function Features({ title, plan, items }: FeaturesProps) {
  return (
    <Section>
      <SectionHead title={title} text={plan} textWidth="40ch" />
      <ul className="features">
        {items.map(([name, detail]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span className="text-ink-2">{detail}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

type FaqProps = {
  title?: string;
  items: [question: string, answer: string][];
  /** How many start open. */
  open?: number;
  bg?: string;
  className?: string;
};

export function Faq({
  title = "Questions people ask",
  items,
  open = 1,
  bg = "var(--color-mist)",
  className,
}: FaqProps) {
  return (
    <Section bg={bg} className={className}>
      <div className="split items-start">
        <div className="flex-[1_1_300px]">
          <H2 width={360}>{title}</H2>
        </div>
        <div className="questions min-w-0 flex-[2_1_min(560px,100%)]">
          {items.map(([question, answer], i) => (
            <details key={question} open={i < open}>
              <summary>{question}</summary>
              <Text small width="62ch" className="mt-2.5">
                {answer}
              </Text>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Big links to the products that go with this page. Two or six of them fill every row. */
export function Related({ items }: { items: [product: ProductKey, reason: string][] }) {
  return (
    <section
      aria-label="Related products"
      data-still
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,max(440px,33.3%)),1fr))]"
    >
      {items.map(([key, reason]) => {
        const { name, href, tint, tintInk } = PRODUCTS[key];
        return (
          <Link
            key={key}
            href={href}
            className="group flex flex-col items-start gap-3.5 px-[clamp(20px,5vw,80px)] py-[72px] -outline-offset-8"
            style={{ background: tint }}
          >
            <span className="h2">{name}</span>
            <span className="copy max-w-[36ch]" style={{ color: tintInk }}>
              {reason}
            </span>
            <span className="mt-1.5 text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] group-hover:decoration-[3px]">
              See {key === "app" ? "the phone app" : name}
            </span>
          </Link>
        );
      })}
    </section>
  );
}
