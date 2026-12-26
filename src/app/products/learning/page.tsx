import type { Metadata } from "next";
import learn from "@/assets/screens/learn.webp";
import lesson from "@/assets/screens/lesson.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { TryAndDemo } from "@/components/ui/cta";
import { Screen } from "@/components/ui/media";
import { Section, SectionHead } from "@/components/ui/section";
import { H1, H2, H3, Text } from "@/components/ui/type";
import { ApologyQuestion } from "@/features/learning/apology-question";
import { CourseShelf } from "@/features/learning/course-shelf";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Staff training courses for Nigerian workplaces",
  description:
    "24 ready-made courses on customer service, safety, data protection and managing people, written by Centa and included in every plan.",
  alternates: { canonical: "/products/learning" },
};

const { tint, tintInk } = PRODUCTS.learning;

const REASONS = [
  [
    "Six minutes, not six hours",
    "Each lesson fits in a break. People stop and pick up where they were.",
  ],
  [
    "Your rules, inside the lesson",
    "Add your refund limit or who to call, and staff see it at the right moment.",
  ],
  [
    "Questions that teach",
    "Every answer comes with a reason, so a wrong one still teaches something.",
  ],
  [
    "Something to show for it",
    "They get a certificate when they finish, and you get a record.",
  ],
];

export default function LearningPage() {
  return (
    <>
      <section className="section hero pb-[104px]" style={{ background: tint }}>
        <div className="wrap split items-start gap-x-20 gap-y-14">
          <div className="stack flex-[1_1_min(440px,100%)] gap-[30px]">
            <H1 width={620}>Training that sounds like your job</H1>
            <Text color={tintInk} width="40ch">
              Staff training in short lessons, set in shops, offices and warehouses here in Nigeria.
              We’ve written them, so you only choose who takes them.
            </Text>
            <TryAndDemo />
          </div>
          <ApologyQuestion />
        </div>
      </section>

      <Section bg="#0a1c20">
        <SectionHead
          title="The lesson behind that question"
          titleWidth={560}
          text="“Say sorry properly” takes six minutes. It’s one of 11 lessons in Customer Service: Difficult Situations."
          textWidth="44ch"
          textColor="var(--color-panel-ink)"
        />
        <Screen
          src={lesson}
          alt="A lesson slide: a wedding cake arrived three hours late, and two people apologise in different ways"
        />
      </Section>

      <ProductFilm product="learning" />

      <Section id="courses">
        <SectionHead
          title="24 courses, ready on the first day"
          titleWidth={560}
          text="Give one to a person, a job role or the whole company. New starters can get theirs without you doing a thing."
          textWidth="42ch"
        />
        <CourseShelf />
        <Text className="mt-11" width="70ch">
          Run a hotel, a supermarket, a car dealership, an estate agency, or a law or accounting
          firm? Nigeria’s EFCC regulations say your staff must have money laundering training at
          least once a year. There’s a course here for that.
        </Text>
        <Text className="mt-5" width="70ch">
          Run your shop on SalesCenta? There are four more courses for your till, sales and stock
          teams.
        </Text>
      </Section>

      <Section bg="var(--color-mist)">
        <SectionHead
          title="Know who’s done it, without asking"
          titleWidth={640}
          text="See how each course is going, who’s late, and send a reminder from the same page."
        />
        <Screen
          src={learn}
          alt="The Learn page for HR: the course library, with how many people have finished each one"
        />
      </Section>

      <Section bg={tint}>
        <H2 width={600}>Made to be finished</H2>
        <div className="mt-[60px] flex flex-wrap gap-x-14 gap-y-10">
          {REASONS.map(([title, text]) => (
            <div key={title} className="flex-[1_1_280px]">
              <H3>{title}</H3>
              <Text small color={tintInk} className="mt-2.5">
                {text}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Features
        title="Everything in Learning"
        plan="Every course is in every plan."
        items={[
          ["24 ready-made courses", "Written by Centa, with more on the way."],
          ["Assign to anyone", "A person, a job role or the whole company."],
          ["New starters", "Given their courses automatically."],
          ["Due dates", "With reminders before and after."],
          ["Your own rules", "Added to the lessons they belong in."],
          ["Questions", "In every lesson, with the reason why."],
          ["Certificates", "When someone finishes a course."],
          ["Open courses", "Staff can pick one for themselves."],
          ["Progress by course", "Who’s finished, started or late."],
          ["Learning reports", "Everyone on every course, to download."],
          ["Suggestions", "Tell us which course you need next."],
          ["No extra charge", "It comes with CentaHR."],
        ]}
      />
      <Faq
        items={[
          [
            "Do we have to write the courses?",
            "No. Centa writes them and keeps them up to date. You add your own rules where a lesson asks for them.",
          ],
          [
            "How are the lessons set out?",
            "As slides with pictures and short examples, then a few questions. Most take six to nine minutes.",
          ],
          [
            "Are they right for Nigeria?",
            "Yes. The compliance courses follow Nigerian law, and most of the stories are set in Nigerian workplaces.",
          ],
          [
            "Can staff choose courses themselves?",
            "Yes. Open a course to everyone and it appears in their learning.",
          ],
        ]}
      />
      <Related
        items={[
          ["growth", "Turn a gap you found in a review into a course."],
          ["people", "Make a first course part of joining."],
        ]}
      />
      <Closing title="Give your team their first lesson today" />
    </>
  );
}
