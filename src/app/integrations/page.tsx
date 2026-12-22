import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/site/closing";
import { PageHero } from "@/components/site/page-hero";
import { Faq, Related } from "@/components/site/product-parts";
import { Section, SectionHead } from "@/components/ui/section";
import { H2, H3, Text } from "@/components/ui/type";
import { CalendarPicker } from "@/features/integrations/calendar-picker";
import { Mark, type Tool } from "@/features/integrations/marks";
import { Moments } from "@/features/integrations/moments";
import { ShopAccess } from "@/features/integrations/shop-access";
import { SlackPost, ToolWindow } from "@/features/integrations/windows";

export const metadata: Metadata = {
  title: "Integrations: Slack, your calendar and SalesCenta",
  description:
    "Connect CentaHR to Slack, to Google, Outlook or Apple Calendar with a link, and to SalesCenta. See what each one does and what’s coming next.",
  alternates: { canonical: "/integrations" },
};

const SLACK = [
  [
    "News in your channel",
    "Every announcement you post, birthdays and new starters included, in the channel you choose.",
  ],
  [
    "Who’s out, at 08:30",
    "Monday to Friday, names only. On a day when everyone’s in, there’s no post.",
  ],
  [
    "The rest, one to one",
    "Approvals, leave decisions and 1-on-1s go to the person they’re about. Anyone can switch theirs off.",
  ],
];

const SHOP_STEPS = [
  ["Connect once", "The owner of your SalesCenta account says yes, and that’s it."],
  ["Match your people", "CentaHR finds who’s in both by work email. You check the rest."],
  ["Hire as usual", "Say who needs SalesCenta when you add them, with a role and store."],
  ["Say goodbye safely", "Leavers are switched off. Every night, CentaHR checks nobody was missed."],
];

const NEXT: { tool: Tool; name: string; text: string }[] = [
  {
    tool: "google-calendar",
    name: "Google Calendar",
    text: "1-on-1s and interviews on your own calendar, with a Meet link. Move one there and CentaHR moves it too.",
  },
  {
    tool: "outlook",
    name: "Outlook Calendar",
    text: "The same for Outlook and Microsoft 365, with a Teams link. You’ll also see when people are busy before you book.",
  },
  {
    tool: "google-workspace",
    name: "Google Workspace",
    text: "Your admin allows it once. After that, approved leave puts an out of office on that person’s calendar.",
  },
];

const FILES = [
  ["Your bank", "The bank advice says who gets what, ready to pay from your own account."],
  ["PAYE, pension and NHF", "A file for each one, with every person’s number and amount filled in."],
  ["Your accountant", "Payroll reports by month, department and person, in Excel or CSV."],
  ["The staff list you have now", "Upload it as it is. CentaHR matches your columns, and you check them."],
];

const AMBER_LINK =
  "font-semibold underline decoration-[1.5px] underline-offset-[5px] hover:decoration-[3px]";

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        tint="var(--color-lime)"
        tintInk="#45521a"
        title="Do it once in CentaHR"
        titleWidth={640}
        text="Your other tools hear about it on their own. Pick something that happens at work and see where it shows up."
        className="pb-[104px]"
      >
        <Moments />
      </PageHero>

      <Section id="slack">
        <div className="split items-start">
          <div className="stack flex-[1_1_min(400px,100%)]">
            <Mark tool="slack" />
            <H2 width={480}>Slack hears it from CentaHR</H2>
            <dl className="mt-3 w-full">
              {SLACK.map(([title, text]) => (
                <div key={title} className="border-t border-line py-5">
                  <dt className="text-[18px] font-semibold">{title}</dt>
                  <dd className="mt-1 max-w-[50ch] text-[17px] leading-[1.55] text-ink-2">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex min-w-0 flex-[1.2_1_min(480px,100%)] flex-col gap-6">
            <ToolWindow tool="slack" name="#general">
              <SlackPost
                when="Thursday, 10:12"
                title="📣 We close at 2pm on Friday"
                text="The generator is being serviced. Please finish deliveries by noon, and have a good weekend."
              />
              <SlackPost when="Friday, 08:30" title="🌴 Out today: 1 person" text="Tunde Bakare" />
            </ToolWindow>
            <ToolWindow tool="slack" name="Message to Zainab">
              <SlackPost
                when="Friday, 09:05"
                title="Update on your leave request"
                text="Your leave request has been approved!"
              />
            </ToolWindow>
          </div>
        </div>
      </Section>

      <Section id="calendars" bg="var(--color-mist)">
        <div className="split">
          <div className="min-w-0 flex-[1.2_1_min(480px,100%)]">
            <CalendarPicker />
          </div>
          <div className="stack flex-[1_1_min(380px,100%)]">
            <Mark tool="links" />
            <H2 width={480}>Work, on the calendar they already check</H2>
            <Text>
              Each person gets private links for who’s out, public holidays and their own shifts.
              One tap adds them to Google, Outlook or Apple Calendar, and they keep themselves up to
              date.
            </Text>
            <Text>
              People only see the leave they could already see in CentaHR. If a link gets passed
              around, they can reset it and the old one stops working.
            </Text>
          </div>
        </div>
      </Section>

      <Section id="salescenta" bg="var(--color-panel)">
        <div className="split">
          <div className="stack flex-[1_1_min(380px,100%)]">
            <Mark tool="salescenta" />
            <H2 width={480}>Your shop always knows who works there</H2>
            <Text color="var(--color-panel-ink)">
              SalesCenta is our software for selling, at the counter and online. Connect the two and
              nobody has to remember to open or close a login.
            </Text>
            <Text color="var(--color-panel-ink)">
              When someone changes job or store, CentaHR asks you one question. Go on, answer this
              one.
            </Text>
            <a href="https://www.salescenta.com/" className={AMBER_LINK}>
              Visit SalesCenta
            </a>
          </div>
          <div className="min-w-0 flex-[1.2_1_min(480px,100%)]">
            <ShopAccess />
          </div>
        </div>
        <ol className="steps mt-[72px] [--step:#ffb54d]">
          {SHOP_STEPS.map(([title, text]) => (
            <li key={title} className="flex-[1_1_210px]">
              <strong className="display text-[22px] tracking-[-0.02em]">{title}</strong>
              <Text small color="var(--color-panel-ink)" className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="coming-soon" bg="var(--color-lilac)">
        <SectionHead
          title="Coming soon"
          text="These are built and not switched on yet. Until they are, the calendar links above work with both."
          textColor="#463d72"
        />
        <ul className="grid grid-cols-1 gap-x-12 gap-y-12 min-[960px]:grid-cols-3">
          {NEXT.map(({ tool, name, text }) => (
            <li key={tool} data-rise className="border-t-[1.5px] border-ink pt-7">
              <Mark tool={tool} />
              <H3 className="mt-5">{name}</H3>
              <Text small color="#463d72" width="42ch" className="mt-2">
                {text}
              </Text>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="files">
        <SectionHead
          title="And a file for everywhere else"
          titleWidth={620}
          text="Some places don’t connect to anything. For those, CentaHR gives you what they ask for."
        />
        <dl className="grid grid-cols-1 gap-x-16 min-[760px]:grid-cols-2">
          {FILES.map(([name, text]) => (
            <div key={name} className="border-t border-line py-7">
              <dt className="h3">{name}</dt>
              <dd className="mt-2 max-w-[48ch] text-[17px] leading-[1.55] text-ink-2">{text}</dd>
            </div>
          ))}
        </dl>
        <Text className="mt-6">
          Use something that isn’t here?{" "}
          <Link href="/contact" className={AMBER_LINK}>
            Tell us what it is
          </Link>
          . It helps us choose what to build next.
        </Text>
      </Section>

      <Faq
        items={[
          [
            "Which plan do I need?",
            "Any of them. Integrations are part of every CentaHR plan. Slack and SalesCenta are separate products with their own prices.",
          ],
          [
            "Who can connect a tool?",
            "Admins and HR. Everyone else chooses for themselves whether to get Slack messages, and which calendar links to add.",
          ],
          [
            "Can people in Slack read our CentaHR chats?",
            "No. Chats never leave CentaHR. Slack gets your announcements, the names of who’s out, and each person’s own notifications.",
          ],
          [
            "How does CentaHR know who’s who in Slack?",
            "By work email. If someone uses a different one in Slack, they still get everything in CentaHR and on their phone.",
          ],
          [
            "What happens if I disconnect something?",
            "CentaHR stops sending to it straight away. Your records don’t change, and nobody loses access to SalesCenta because of it.",
          ],
        ]}
      />
      <Related
        items={[
          ["culture", "The feed and the chat your Slack posts start from."],
          ["time", "Leave, rotas and holidays, before they reach a calendar."],
        ]}
      />
      <Closing title="Connect it once and get on with your day" />
    </>
  );
}
