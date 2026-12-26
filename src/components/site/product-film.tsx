import Image, { type StaticImageData } from "next/image";
import culture from "@/assets/films/culture.webp";
import growth from "@/assets/films/growth.webp";
import hiring from "@/assets/films/hiring.webp";
import learning from "@/assets/films/learning.webp";
import pay from "@/assets/films/pay.webp";
import people from "@/assets/films/people.webp";
import app from "@/assets/films/phone-app.webp";
import time from "@/assets/films/time.webp";
import { Grow } from "@/components/motion/scroll";
import { Film } from "@/components/ui/film";
import { Section, Split } from "@/components/ui/section";
import { PRODUCTS, type ProductKey } from "@/lib/products";

type ProductFilmDetails = {
  title: string;
  text: string;
  cover: StaticImageData;
  /** In public/videos, as an .mp4 and a .vtt with the captions. */
  file: string;
  seconds: number;
  /** For covers that are dark in the middle. */
  button?: string;
};

const FILMS: Record<ProductKey, ProductFilmDetails> = {
  people: {
    title: "Where’s Zainab’s contract?",
    text: "In an email, with her bank details on a paper form. Watch it all move into one file.",
    cover: people,
    file: "centahr-people",
    seconds: 23,
  },
  time: {
    title: "Eight o’clock. Who’s in?",
    text: "Amara clocks in at her branch and it goes through. See what happens when she tries it from the bus.",
    cover: time,
    file: "centahr-time",
    seconds: 23,
  },
  pay: {
    title: "Payday’s close. Is every figure right?",
    text: "Watch one salary worked out line by line, then checked, signed off and paid from your own bank.",
    cover: pay,
    file: "centahr-pay",
    seconds: 26,
  },
  culture: {
    title: "Chidi stayed late. Who noticed?",
    text: "It starts with one shoutout. Then the whole company is clapping.",
    cover: culture,
    file: "centahr-culture",
    seconds: 23,
    button: "bg-amber text-deep",
  },
  app: {
    title: "One day, on one app",
    text: "It starts with a clock-in at two minutes to eight, and ends with payslips at five.",
    cover: app,
    file: "centahr-phone-app",
    seconds: 26,
    button: "bg-amber text-deep",
  },
  hiring: {
    title: "Forty CVs, and the best one’s going cold",
    text: "Watch Adaeze go from one envelope in the pile to an offer she signs on her phone.",
    cover: hiring,
    file: "centahr-hiring",
    seconds: 23,
  },
  growth: {
    title: "What did Amara do in March?",
    text: "It’s appraisal week and the box is empty. Watch her whole year come back.",
    cover: growth,
    file: "centahr-growth",
    seconds: 23,
  },
  learning: {
    title: "A lesson that fits in a break",
    text: "See a lesson, a question about real work, and the certificate at the end.",
    cover: learning,
    file: "centahr-learning",
    seconds: 23,
  },
};

/** The product's film, near the top of its page. */
export function ProductFilm({ product }: { product: ProductKey }) {
  const { title, text, cover, file, seconds, button } = FILMS[product];
  return (
    <Section id="film" bg="var(--color-mist)">
      <Split grow={1.9} title={title} text={text}>
        <Grow>
          <Film
            src={`/videos/${file}.mp4`}
            captions={`/videos/${file}.vtt`}
            name={`The CentaHR ${PRODUCTS[product].name} film`}
            label={`Watch the film, ${seconds} seconds`}
            button={button}
          >
            <Image
              src={cover}
              alt=""
              sizes="(max-width: 960px) 92vw, 780px"
              className="size-full object-cover"
            />
          </Film>
        </Grow>
      </Split>
    </Section>
  );
}
