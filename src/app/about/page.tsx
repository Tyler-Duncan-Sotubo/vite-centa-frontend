import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import salescenta from "@/assets/logos/salescenta-color.png";
import { Grow } from "@/components/motion/scroll";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { StoryVideo } from "@/components/site/story-video";
import { TRIAL_LABEL } from "@/components/ui/cta";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { OfficeClocks } from "@/features/company/office-clocks";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us: HR software made in Lagos and Croydon",
  description:
    "CentaHR is made by the team behind TooXclusive Digital, in Lagos and Croydon. Working with Nigerian businesses since 2015.",
  alternates: { canonical: "/about" },
};

const INK = "#5c4310";

const STORY = [
  [
    "2015",
    "A studio opens in Lagos",
    "TooXclusive Digital starts helping businesses across Nigeria get found and sell online.",
  ],
  [
    "2025",
    "We start on CentaHR",
    "Staff records, leave, attendance and payroll, with a phone app for everyone on the team.",
  ],
  [
    "2026",
    "SalesCenta joins it",
    "Software for shops that sell online, at the counter and on WhatsApp, from the same team.",
  ],
  [
    "Today",
    "HR gets its good news back",
    "A company feed, shoutouts, chat and ready-made courses are now part of every CentaHR plan.",
  ],
];

const BELIEFS = [
  [
    "Pay has to be right",
    "PAYE follows the Nigeria Tax Act 2025, and you see every deduction before you approve a run.",
  ],
  [
    "Work is people first",
    "Birthdays, thank yous and team chat sit beside leave and payslips, because that’s what a company is made of.",
  ],
  [
    "Private means private",
    "Only the people in a chat can read it. HR sees a message only when someone reports it.",
  ],
  [
    "You shouldn’t need an HR team to start",
    "A name, an email and a start date is enough to add someone. The rest can follow.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tint="var(--color-butter)"
        tintInk={INK}
        title="Two offices, one payday to get right"
        titleWidth={820}
        text="CentaHR is made by the team behind TooXclusive Digital: designers, engineers and writers in Lagos and Croydon."
        textWidth="42ch"
        actions={
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.trial} className="button button-primary">
              {TRIAL_LABEL}
            </a>
            <Link href="/contact" className="button button-outline">
              Talk to us
            </Link>
          </div>
        }
      >
        <OfficeClocks ink={INK} />
      </PageHero>

      <Section id="story">
        <SectionHead
          title="Building for Nigerian businesses since 2015"
          titleWidth={760}
          text="We came to HR from the other side of the counter: building websites, shops and campaigns for companies that also had people to pay."
          textWidth="44ch"
        />
        <ol className="steps [--step:var(--color-teal)]">
          {STORY.map(([year, title, text]) => (
            <li key={year} className="flex-[1_1_230px]">
              <span className="display block text-[clamp(34px,3.2vw,48px)] leading-none tracking-[-0.04em] text-teal">
                {year}
              </span>
              <strong className="mt-4 block text-[19px]">{title}</strong>
              <Text small className="mt-1.5" width="34ch">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="var(--color-panel)">
        <H2 width={700}>What we hold on to</H2>
        <dl className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-x-20 gap-y-12">
          {BELIEFS.map(([title, text]) => (
            <div key={title} className="border-t-[1.5px] border-[#5d8287] pt-6">
              <dt className="display text-[clamp(25px,2.4vw,36px)] leading-[1.06] tracking-[-0.03em]">
                {title}
              </dt>
              <dd className="mt-3 max-w-[46ch] text-[17px] leading-[1.55] text-panel-ink">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section bg="var(--color-mist)">
        <div className="split">
          <div className="stack flex-[1_1_320px]">
            <H2 width={460}>Who we build it for</H2>
            <Text>
              Companies like Naka Entertainment. Its founder and CEO, Odinaka Onu, on running the
              business with Centa.
            </Text>
          </div>
          <Grow className="min-w-0 flex-[2_1_min(560px,100%)]">
            <StoryVideo />
          </Grow>
        </div>
      </Section>

      <section
        aria-label="More from the same team"
        data-still
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]"
      >
        <a
          href="https://www.salescenta.com/"
          className="group flex flex-col items-start gap-5 bg-mint px-[clamp(20px,5vw,80px)] py-[72px] -outline-offset-8"
        >
          <Image src={salescenta} alt="SalesCenta" sizes="222px" className="h-auto w-[222px]" />
          <span className="copy max-w-[38ch] text-[#2c5040]">
            Our software for shops. Online, counter, wholesale and WhatsApp orders in one order
            book.
          </span>
          <span className="text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] group-hover:decoration-[3px]">
            Visit SalesCenta
          </span>
        </a>
        <a
          href="https://tooxclusivedigital.agency/"
          className="group flex flex-col items-start gap-5 bg-peach px-[clamp(20px,5vw,80px)] py-[72px] -outline-offset-8"
        >
          <span className="h2 leading-[0.94]">TooXclusive Digital</span>
          <span className="copy max-w-[38ch] text-[#5a3a28]">
            The studio we come from. SEO, websites and online stores for brands in Nigeria and the
            UK.
          </span>
          <span className="text-[16px] font-semibold underline decoration-[1.5px] underline-offset-[5px] group-hover:decoration-[3px]">
            Visit TooXclusive Digital
          </span>
        </a>
      </section>
      <Closing title="See what we’ve been building" />
    </>
  );
}
