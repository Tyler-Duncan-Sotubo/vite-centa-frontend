import feed from "@/assets/screens/feed.webp";
import messages from "@/assets/screens/messages.webp";
import { Drift } from "@/components/motion/scroll";
import { Screen } from "@/components/ui/media";
import { Section } from "@/components/ui/section";
import { Claps } from "./claps";
import styles from "./culture.module.css";

const PICTURE_SIZES = "(max-width: 960px) 92vw, 820px";
const title = "h3 text-[clamp(23px,2vw,30px)] leading-[1.1] tracking-[-0.025em]";
const copy = "mt-4 max-w-[40ch] text-[17px] leading-normal";

const PROMISES = [
  {
    title: "Private chats stay private",
    text: "Only the people in a chat can read it. HR sees a message only when someone reports it.",
  },
  {
    title: "Nobody’s big day gets missed",
    text: "Birthdays, work anniversaries and new starters can be posted for you on the day.",
  },
  {
    title: "Part of every plan",
    text: "The feed, shoutouts and chat come with Starter. There’s nothing extra to buy.",
  },
];

export function Culture() {
  return (
    <Section id="culture" bg="var(--color-amber)" className="py-[104px] max-[760px]:py-[72px]">
      <h2 className="h1 max-w-[11.8em] text-[clamp(36px,4.8vw,72px)] leading-[0.96] font-bold">
        HR software your people open for the good news
      </h2>
      <p className="mt-7 max-w-[50ch] text-[19px] leading-normal">
        Most HR software goes quiet between paydays. CentaHR gives your whole company a place to say
        thank you, celebrate and talk.
      </p>

      <div className={styles.grid}>
        <div className={styles.praise}>
          <h3 className={title}>Say well done where everyone can see it</h3>
          <p className={copy}>
            Anyone can give a colleague a shoutout and tie it to one of your company values. It’s
            saved with their feedback too, ready for review time.
          </p>
          <p className="mb-3 mt-7 text-[17px] font-bold">Go on, give Chidi a clap</p>
          <Claps />
        </div>
        <Drift by={18} className={styles.feed}>
          <Screen
            src={feed}
            sizes={PICTURE_SIZES}
            className={styles.picture}
            alt="The company feed in CentaHR: a shoutout for Chidi Nwosu, a birthday post for Zainab Yusuf and news of the end of year party"
          />
        </Drift>
        <div className={styles.chat}>
          <h3 className={title}>Bring the work chat back to work</h3>
          <p className={copy}>
            One-to-one and group chats for the whole team, with photos and documents. Nobody has to
            share a personal number, and when someone leaves the company, their access goes too.
          </p>
        </div>
        <Drift by={46} className={styles.messages}>
          <Screen
            src={messages}
            sizes={PICTURE_SIZES}
            className={styles.picture}
            alt="Messages in CentaHR: a group chat of six people planning the end of year party"
          />
        </Drift>
      </div>

      <dl className="mt-[72px] grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-10 gap-y-8">
        {PROMISES.map((promise) => (
          <div key={promise.title} className="border-t-[1.5px] border-ink pt-4">
            <dt className="text-[18px] font-bold">{promise.title}</dt>
            <dd className="mt-1.5 text-[17px] leading-normal">{promise.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
