import type { Metadata } from "next";
import claims from "@/assets/phone/claims.webp";
import timesheet from "@/assets/phone/timesheet.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { ProductHero } from "@/components/site/product-hero";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { Handset } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import { StoreBadges } from "@/components/ui/store-badges";
import { H2, H3, Text } from "@/components/ui/type";
import { PhonesByRole } from "@/features/phone-app/phones-by-role";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Employee self-service app for iPhone and Android",
  description:
    "Staff clock in, ask for leave, claim money back and open payslips. Managers approve in a tap. Free with every plan.",
  alternates: { canonical: "/products/phone-app" },
};

const { tint, tintInk } = PRODUCTS.app;

const MONDAY = [
  ["07:58", "Amara clocks in", "She’s at the Ikeja branch, so it goes through."],
  ["10:15", "Zainab asks for four days in December", "Her balance is on the same screen."],
  ["10:40", "Her manager says yes", "Between two meetings, from the approvals screen."],
  [
    "13:20",
    "Ibrahim photographs a fuel receipt",
    "₦18,500, off to be approved before he’s back on the road.",
  ],
  ["17:04", "Everyone gets their payslip", "With PAYE, pension and NHF shown line by line."],
];

const WHERE = [
  {
    title: "On the phone",
    items: [
      "Clocking in and timesheets",
      "Leave, claims and salary advances",
      "Payslips and benefits",
      "Chat, the feed and shoutouts",
      "Courses, tasks, feedback and appraisals",
      "Approvals and team attendance",
      "The rota, org chart and assets",
    ],
  },
  {
    title: "On your computer",
    items: [
      "Setting up and running payroll",
      "Hiring, interviews and offers",
      "Uploading your staff list",
      "Reports and downloads",
      "Settings and permissions",
    ],
  },
];

const SETUP = [
  ["You send the invites", "To one person, or to everyone on your list."],
  ["They get the app", "From the App Store or Google Play, for free."],
  ["They sign in and say hello", "Clocking in, leave and payslips are ready straight away."],
];

export default function PhoneAppPage() {
  return (
    <>
      <ProductHero
        product="app"
        title="HR in everyone’s pocket"
        titleWidth={640}
        text="One employee app for iPhone and Android. What you see depends on your job."
        textWidth="36ch"
        actions={<StoreBadges />}
        className="pb-[104px]"
      >
        <PhonesByRole />
      </ProductHero>

      <ProductFilm product="app" />

      <Section id="monday">
        <div className="split items-start">
          <div className="min-w-0 flex-[1.5_1_min(560px,100%)]">
            <H2 width={560}>Monday, from a phone</H2>
            <ol className="mt-11">
              {MONDAY.map(([time, title, text]) => (
                <li
                  key={time}
                  className="flex items-baseline gap-8 pb-[34px] max-[520px]:flex-col max-[520px]:gap-2"
                >
                  <time className="display flex-[0_0_132px] text-[38px] leading-none tracking-[-0.045em] text-[#4b3aa8] tabular-nums max-[520px]:flex-none max-[520px]:text-[28px]">
                    {time}
                  </time>
                  <div>
                    <H3>{title}</H3>
                    <Text small width="46ch" className="mt-1.5">
                      {text}
                    </Text>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-[1_1_320px] items-start gap-6 pt-3">
            <div className="min-w-0 flex-1 pt-[90px]">
              <Handset
                src={claims}
                alt="The Reimbursements screen, with a fuel claim waiting"
                className="w-full"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Handset
                src={timesheet}
                alt="The Timesheet screen: 48 hours 25 minutes worked in November"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section bg="var(--color-panel)">
        <H2 width={760}>What’s on the phone, and what needs a bigger screen</H2>
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-x-20 gap-y-12">
          {WHERE.map((place) => (
            <div key={place.title}>
              <H3>{place.title}</H3>
              <ul className="mt-5">
                {place.items.map((item) => (
                  <li key={item} className="border-t border-[#2c5a60] py-3.5 text-[17px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section bg={tint}>
        <H2 width={640}>Your whole team, set up by lunch</H2>
        <ol className="steps mt-[52px] [--step:#7b68d8]">
          {SETUP.map(([title, text]) => (
            <li key={title} className="flex-[1_1_260px]">
              <strong className="display text-[23px] tracking-[-0.02em]">{title}</strong>
              <Text small color={tintInk} className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <Features
        title="Everything in the app"
        plan="The app is free with every plan. Some parts need the plan they belong to."
        items={[
          ["Clock in and out", "At your offices or an approved place."],
          ["Timesheet", "Hours worked, week by week."],
          ["Leave", "Balances, requests and public holidays."],
          ["Payslips", "Every month, ready to share."],
          ["Reimbursements", "With a photo of the receipt."],
          ["Salary advances", "Ask, and follow the repayments."],
          ["Benefits and assets", "What you have and what you can ask for."],
          ["Tasks and appraisals", "Your goals and reviews."],
          ["Announcements", "Company news, wherever you work."],
          ["Chat", "One person, or a group."],
          ["The feed", "Posts, shoutouts and birthdays."],
          ["Courses", "A few minutes at a time."],
          ["Approvals", "For managers, in one list."],
          ["Hand over approvals", "Pass them on while you’re away."],
          ["Notifications", "When something needs you."],
        ]}
      />
      <Faq
        items={[
          [
            "Does every member of staff need a smartphone?",
            "No. They can clock in, ask for leave, claim money back and open payslips in a browser too.",
          ],
          [
            "Does the app follow my staff around?",
            "No. It checks where the phone is when someone clocks in or out, to see that they’re at work.",
          ],
          [
            "Is it a separate price?",
            "No. The app comes with every plan, for everyone on your team.",
          ],
          [
            "Is chat in the app?",
            "Yes. Message one person or a group from the app or the web, and carry on where you left off.",
          ],
        ]}
      />
      <Related
        items={[
          ["time", "See the whole company’s day from your desk."],
          ["culture", "A feed and shoutouts worth opening the app for."],
        ]}
      />
      <Closing title="Put HR in everyone’s pocket" />
    </>
  );
}
