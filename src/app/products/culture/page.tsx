import type { Metadata } from "next";
import Link from "next/link";
import celebrations from "@/assets/screens/celebrations.webp";
import feed from "@/assets/screens/feed.webp";
import messages from "@/assets/screens/messages.webp";
import { Closing } from "@/components/site/closing";
import { ProductFilm } from "@/components/site/product-film";
import { ProductHero } from "@/components/site/product-hero";
import { Faq, Features, Related } from "@/components/site/product-parts";
import { Crop, Screen } from "@/components/ui/media";
import { Section, SectionHead, Split } from "@/components/ui/section";
import { H2, Text } from "@/components/ui/type";
import { ShoutoutMaker } from "@/features/culture/shoutout-maker";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Employee engagement software: feed, chat, shoutouts",
  description:
    "A company feed, shoutouts, celebrations and private work chat, inside the HR system your team already uses. In every CentaHR plan.",
  alternates: { canonical: "/products/culture" },
};

const { tint, tintInk } = PRODUCTS.culture;

export default function CulturePage() {
  return (
    <>
      <ProductHero
        product="culture"
        title="People stay where they feel seen"
        titleWidth={760}
        text="A company feed, shoutouts, celebrations and staff chat, inside the HR system your team already signs in to."
        className="pb-0"
      >
        <div id="feed" className="max-h-[620px] overflow-hidden rounded-t-[14px]">
          <Screen
            first
            src={feed}
            alt="The company feed: an announcement with reactions, a shoutout and a welcome for a new starter"
          />
        </div>
      </ProductHero>

      <ProductFilm product="culture" />

      <Section id="shoutouts">
        <SectionHead
          title="Say thank you. It takes a minute."
          titleWidth={620}
          text="Try it. Everyone sees it in the feed, and it counts as praise when their review comes round."
          textWidth="40ch"
        />
        <ShoutoutMaker />
      </Section>

      <Section id="chat" bg="var(--color-panel)">
        <Split
          grow={2}
          title="Work chat, without giving out your number"
          text="Message one person or a whole branch. When someone leaves, they’re out of the chat too."
          textColor="var(--color-panel-ink)"
        >
          <Crop
            src={messages}
            alt="The Messages page: a group chat planning the end of year party"
            box={[80, 56, 1360, 846]}
          />
        </Split>
      </Section>

      <Section>
        <div className="max-w-[1040px]">
          <h2 className="display text-[clamp(36px,4.8vw,72px)] leading-[0.98] tracking-[-0.045em]">
            HR can’t read your chats
          </h2>
          <div className="mt-10 flex flex-wrap gap-x-16 gap-y-7">
            <div className="flex-[1_1_min(380px,100%)]">
              <Text>
                Chats are private to the people in them. There’s no switch that lets a manager, HR or
                our own support team look in.
              </Text>
            </div>
            <div className="flex-[1_1_min(380px,100%)]">
              <Text>
                If a message is wrong, anyone can report it. HR then sees that one message, who sent
                it and who reported it, and nothing else.
              </Text>
            </div>
          </div>
        </div>
      </Section>

      <Section id="birthdays" bg="var(--color-mist)">
        <Split
          flip
          grow={1.9}
          title="Nobody’s big day slips past"
          text="Work anniversaries and new starters go up on the feed on the day. Birthdays do too, once you turn them on."
        >
          <Crop
            src={celebrations}
            alt="The Celebrations page: birthdays, work anniversaries and new starters coming up"
            box={[92, 60, 1346, 800]}
          />
        </Split>
      </Section>

      <Section bg={tint}>
        <div className="split">
          <div className="flex-[1_1_min(420px,100%)]">
            <H2 width={520}>It isn’t extra. It’s the same system.</H2>
          </div>
          <div className="stack flex-[1.3_1_min(520px,100%)]">
            <Text color={tintInk}>
              Pay, leave and appraisals are what your team has to use. The feed and chat are why
              they’ll open CentaHR on a Tuesday.
            </Text>
            <Text color={tintInk}>
              So a policy gets read, a new face gets a welcome in Lagos and in Abuja, and good work
              gets noticed by more than one manager.
            </Text>
            <Link href={PRODUCTS.growth.href} className="button button-outline">
              See how praise reaches a review
            </Link>
          </div>
        </div>
      </Section>

      <Features
        title="Everything in Culture"
        plan="The feed, shoutouts and chat are in every plan."
        items={[
          ["Company feed", "News and photos in one place."],
          ["Shoutouts", "From anyone to anyone, tied to your values."],
          ["Reactions and comments", "So it isn’t only HR talking."],
          ["Celebrations", "Birthdays, anniversaries and new starters."],
          ["Direct messages", "One person to another."],
          ["Group chats", "For a team, a branch or a project."],
          ["Report a message", "Private to HR, one message at a time."],
          ["Your company values", "Choose the ones shoutouts can show."],
          ["Announcements", "To everyone, or only the people it’s for."],
          ["Culture reports", "See who’s being thanked and who isn’t."],
        ]}
      />
      <Faq
        items={[
          [
            "Can managers or HR read private chats?",
            "No. HR sees a message only when someone in the chat reports it, and then only that message.",
          ],
          [
            "Can we turn birthdays off?",
            "They’re off to begin with. Turn them on if your team would like it.",
          ],
          [
            "Is chat in the phone app?",
            "It’s on the web today and comes to iPhone and Android with the next app update.",
          ],
          [
            "Who can post in the feed?",
            "You decide. Everyone can give shoutouts, react and comment.",
          ],
        ]}
      />
      <Related
        items={[
          ["growth", "Shoutouts turn up as praise in appraisals."],
          ["app", "The feed goes wherever your team does."],
        ]}
      />
      <Closing title="Say thank you before Friday" />
    </>
  );
}
