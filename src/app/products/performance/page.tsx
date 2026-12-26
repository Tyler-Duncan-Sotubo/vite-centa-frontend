import type { Metadata } from "next";
import kpis from "@/assets/screens/kpis.webp";
import objectives from "@/assets/screens/objectives.webp";
import oneOnOne from "@/assets/screens/one-on-one.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { ProductHero } from "@/components/site/product-hero";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { Year } from "@/features/growth/year";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Performance appraisal software in Nigeria",
  description:
    "CentaHR keeps goals, 1-on-1s and feedback as the year goes on, so appraisals start with what really happened.",
  alternates: { canonical: "/products/performance" },
};

const { tint, tintInk } = PRODUCTS.growth;

const FEEDBACK = [
  {
    quote: "She stayed until the count was finished, and found the missing cartons.",
    from: "Praise from Kemi, in March",
    look: "bg-butter",
  },
  {
    quote: "Tell the warehouse earlier when a promo is coming.",
    from: "Something to improve, from Tunde, in July",
    look: "bg-sky ml-14 max-[520px]:ml-6",
  },
  {
    quote: "Whoever trained David did a great job. It was Amara.",
    from: "A shoutout from the company feed, in September",
    look: "bg-blush",
  },
];

const REVIEW = [
  ["They write theirs", "Each person looks back at their own year first."],
  ["You write yours", "With their tasks, values, feedback and attendance on the same page."],
  ["Scores are compared", "See if one manager marks much higher or lower than the rest."],
  ["You talk about it", "And the next goals start the same day."],
];

export default function PerformancePage() {
  return (
    <>
      <ProductHero
        product="growth"
        title="Appraisals shouldn’t be a memory test"
        titleWidth={820}
        text="Performance management software that keeps goals, 1-on-1s and feedback all year, so a review starts with what really happened."
        className="pb-[104px]"
      >
        <Year />
      </ProductHero>

      <ProductFilm product="growth" />

      <Section id="one-on-ones">
        <SectionHead
          title="Start with a proper conversation"
          titleWidth={640}
          text="Either of you can add to the agenda. Notes you share stay with the 1-on-1, and private ones stay with you."
        />
        <Screen
          src={oneOnOne}
          alt="A 1-on-1 with Amara Okafor: a shared agenda, shared notes and private notes"
        />
      </Section>

      <Section id="goals" bg="var(--color-panel)">
        <div className="split">
          <div className="stack flex-[1_1_min(360px,100%)]">
            <H2 width={480}>Everyone can see what their work is for</H2>
            <Text color="var(--color-panel-ink)">
              Set what the company wants this quarter. Teams add their part, tasks sit underneath,
              and progress adds up on its own.
            </Text>
          </div>
          <div className="min-w-0 flex-[1.8_1_min(560px,100%)]">
            <Crop
              src={objectives}
              alt="The Objectives page: two company objectives, each with two team objectives and their progress"
              box={[92, 60, 1346, 690]}
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="split items-start">
          <div className="flex min-w-0 flex-[1.1_1_min(460px,100%)] flex-col gap-[18px]">
            {FEEDBACK.map(({ quote, from, look }) => (
              <figure
                key={from}
                className={`rounded-[22px] rounded-bl-[4px] px-7 py-6 ${look}`}
              >
                <blockquote className="display text-[20px] leading-[1.22] font-medium tracking-[-0.02em]">
                  {quote}
                </blockquote>
                <figcaption className="mt-3 text-[16px]">{from}</figcaption>
              </figure>
            ))}
          </div>
          <div className="stack flex-[1_1_min(400px,100%)]">
            <H2 width={480}>Feedback while it’s still useful</H2>
            <Text>
              Ask for it, give it, or let a shoutout count as praise. Staff can give it without their
              name if you allow that.
            </Text>
            <Text>
              It’s all there at review time, next to their tasks, values and attendance.
            </Text>
          </div>
        </div>
      </Section>

      <Section bg="var(--color-mist)">
        <Split
          flip
          grow={1.9}
          title="Numbers with a target, not a feeling"
          text="Give each person the few figures that matter in their job. You see who’s on track early enough to help."
        >
          <Crop
            src={kpis}
            alt="The KPIs page: each person’s target, figure so far and status"
            box={[92, 70, 1346, 846]}
          />
        </Split>
      </Section>

      <Section bg={tint}>
        <H2 width={620}>Then the review is the easy part</H2>
        <ol className="steps mt-[52px] [--step:#4a7fd0]">
          {REVIEW.map(([title, text]) => (
            <li key={title} className="flex-[1_1_210px]">
              <strong className="display text-[22px] tracking-[-0.02em]">{title}</strong>
              <Text small color={tintInk} className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <Features
        title="Everything in Growth"
        plan="Performance is in the Pro plan. Shoutouts are in every plan."
        items={[
          ["Objectives", "For the company and for each team."],
          ["Tasks", "Linked to the objective they help."],
          ["KPIs", "Targets and results, person by person."],
          ["1-on-1s", "Agendas, shared notes and private notes."],
          ["Feedback", "Praise and things to improve, any time."],
          ["360° feedback", "From the people they work with."],
          ["Shoutouts", "Counted as praise at review time."],
          ["Appraisals", "Your own questions, values and scores."],
          ["Review cycles", "Once a quarter, twice a year or yearly."],
          ["Calibration", "Compare scores before they’re final."],
          ["Google and Outlook", "1-on-1s on your own calendar. Coming soon."],
          ["Performance reports", "See what’s finished and what’s late."],
        ]}
      />
      <Faq
        items={[
          [
            "Can staff see what’s written about them?",
            "They see the feedback, shared notes and finished reviews meant for them. Your private notes stay private.",
          ],
          ["Can feedback be anonymous?", "Yes, if you allow it. You decide in the settings."],
          [
            "Do we have to use all of it?",
            "No. Many teams start with 1-on-1s and add goals or appraisals later.",
          ],
          [
            "Can we ask our own appraisal questions?",
            "Yes. Choose the questions, the values you score and when each cycle opens.",
          ],
        ]}
      />
      <Related
        items={[
          ["learning", "When a review finds a gap, give them the course for it."],
          ["culture", "A shoutout today is evidence in December."],
        ]}
      />
      <Closing title="Start keeping the year’s notes today" />
    </>
  );
}
