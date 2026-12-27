import type { Metadata } from "next";
import board from "@/assets/screens/hiring-board.webp";
import interviews from "@/assets/screens/interviews.webp";
import offers from "@/assets/screens/offers.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { TryAndDemo } from "@/components/ui/cta";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H1, H2, Text } from "@/components/ui/type";
import { HireAdaeze } from "@/features/hiring/hire-adaeze";
import { OfferLetter } from "@/features/hiring/offer-letter";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Recruitment software for Nigerian businesses",
  description:
    "Post jobs, follow every candidate on one board, book interviews and send offer letters people can sign from their phone.",
  alternates: { canonical: "/products/hiring" },
};

const { tint, tintInk } = PRODUCTS.hiring;

export default function HiringPage() {
  return (
    <>
      <section className="section hero pb-0" style={{ background: tint }}>
        <div className="wrap flex flex-col items-center gap-[26px] text-center">
          <H1 width={980}>From job advert to signed offer</H1>
          <Text color={tintInk} width="48ch">
            Recruitment software that keeps every applicant, interview and offer on one board, so
            good people don’t go cold in your inbox.
          </Text>
          <TryAndDemo />
          <div className="mt-[34px] max-h-[600px] w-full overflow-hidden rounded-t-[14px]">
            <Screen
              first
              src={board}
              alt="The hiring board: candidates for Store Manager, Lekki, in Applied, Screening, Interview and Offer"
            />
          </div>
        </div>
      </section>

      <ProductFilm product="hiring" />

      <Section id="hire">
        <SectionHead
          className="mb-11"
          title="Hire Adaeze"
          titleWidth={480}
          text="She wants to be your next sales associate. Move her along and see what happens on both sides."
          textWidth="44ch"
        />
        <HireAdaeze />
      </Section>

      <Section bg="var(--color-mist)">
        <Split
          grow={1.9}
          title="Interviews that don’t clash"
          text="Book them on one calendar. Each interviewer fills in the same scorecard, so you compare people and not moods."
        >
          <Crop
            src={interviews}
            alt="The Interview calendar for November 2026, with ten interviews booked"
            box={[92, 138, 1346, 846]}
          />
        </Split>
      </Section>

      <Section bg={tint}>
        <div className="split">
          <div className="min-w-0 flex-[1.1_1_min(460px,100%)]">
            <OfferLetter />
          </div>
          <div className="stack flex-[1.2_1_min(480px,100%)] gap-[26px]">
            <H2 width={560}>Offers they can sign from their phone</H2>
            <Text color={tintInk}>
              Start from your own letter. CentaHR fills in the name, job, pay and start date, then
              emails one link to read it, sign it and send it back.
            </Text>
            <div className="w-full">
              <Crop
                src={offers}
                alt="The Offers page: five offers, marked pending, sent or signed"
                box={[92, 120, 1346, 585]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Features
        title="Everything in Hiring"
        plan="Hiring is in the Pro plan."
        items={[
          ["Job posts", "With a page people can apply on."],
          ["Your own application form", "Ask only what you need to know."],
          ["Hiring stages", "Ready-made for sales, tech and general roles."],
          ["Candidate board", "Drag people from stage to stage."],
          ["CV scoring", "A first look at how well each CV fits the job."],
          ["Talent pool", "Keep good people for next time."],
          ["Interview calendar", "Every interview, in one month view."],
          ["Scorecards", "The same questions for every candidate."],
          ["Email templates", "For the messages you send most."],
          ["Offer letters", "From your own template."],
          ["Offer tracking", "See when an offer is sent and signed."],
          ["Candidate messages", "Write to someone from their own page."],
        ]}
      />
      <Faq
        items={[
          [
            "Where do people apply?",
            "On a page for the job. Share its link on WhatsApp, LinkedIn or anywhere else.",
          ],
          [
            "Can managers join in?",
            "Yes. Add them as interviewers, and they score the people they meet.",
          ],
          [
            "Can I change the hiring stages?",
            "Yes. Start from a ready-made set for sales, tech or general roles and make it your own.",
          ],
          [
            "Does the CV score decide who gets through?",
            "No. It gives you a place to start. You choose who moves on.",
          ],
        ]}
      />
      <Related
        items={[
          ["people", "Your new hire fills in their own file before day one."],
          ["learning", "Courses for hiring, interviewing and first weeks."],
        ]}
      />
      <Closing title="Fill your next role with CentaHR" />
    </>
  );
}
