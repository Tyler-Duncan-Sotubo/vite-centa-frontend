"use client";

import { useState } from "react";

const PEOPLE: Record<string, string> = {
  Amara: "You stayed until the stock count was finished, and still opened on time on Monday.",
  Emeka: "Three deliveries before noon in that rain, and every customer rang to say thank you.",
  Zainab: "You turned an angry call into a thank-you card. The whole team heard about it.",
  Funke: "The new product photos are beautiful. Sales noticed, and so did our customers.",
};
const VALUES = ["Customers first", "Own it", "Help each other"];
const CLAPS = 11;

type ChoiceProps = {
  title: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

function Choice({ title, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-[16px] font-semibold">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
            className={`option border-[1.5px] ${option === value ? "border-ink bg-ink text-white" : "border-[#8b96a0] bg-white hover:border-ink"}`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ShoutoutMaker() {
  const [who, setWho] = useState("Emeka");
  const [value, setValue] = useState(VALUES[0]);
  /** Stays empty until the visitor types, so changing the person changes the example. */
  const [typed, setTyped] = useState<string | null>(null);
  const [clapped, setClapped] = useState(false);
  const message = typed ?? PEOPLE[who];

  return (
    <div className="split items-stretch gap-x-16 gap-y-10">
      <div className="flex min-w-0 flex-[1_1_min(440px,100%)] flex-col gap-7">
        <Choice
          title="Who’s it for?"
          options={Object.keys(PEOPLE)}
          value={who}
          onChange={setWho}
        />
        <div>
          <label htmlFor="shoutout" className="mb-3 block text-[16px] font-semibold">
            What did they do?
          </label>
          <textarea
            id="shoutout"
            rows={4}
            maxLength={180}
            value={message}
            onChange={(event) => setTyped(event.target.value)}
            className="w-full resize-y rounded-[14px] border-[1.5px] border-[#8b96a0] px-[18px] py-4 text-[17px] leading-normal"
          />
        </div>
        <Choice
          title="Which of your values does it show?"
          options={VALUES}
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="flex min-w-0 flex-[1.1_1_min(480px,100%)] items-center rounded-[26px] bg-butter p-11 max-[520px]:p-4">
        <article className="w-full rounded-[18px] bg-white px-[30px] pb-6 pt-7 max-[520px]:px-5">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden
              className="inline-flex size-12 flex-none items-center justify-center rounded-full bg-lilac text-[16px] font-semibold text-[#4b3aa8]"
            >
              NE
            </span>
            <div>
              <p className="text-[17px]">
                <strong>Ngozi Eze</strong> gave a shoutout
              </p>
              <p className="text-ink-2">Just now</p>
            </div>
          </div>
          <div className="mt-5 rounded-[14px] bg-amber px-7 pb-[26px] pt-7">
            <p className="text-[16px] font-semibold">{value}</p>
            <p className="display mt-2.5 text-[36px] leading-[1.02] tracking-[-0.035em]">
              Well done, {who}
            </p>
          </div>
          <p className="mt-5 min-h-[86px] text-[17px] leading-normal wrap-anywhere">
            {message || "Say what they did, and why it mattered."}
          </p>
          <button
            type="button"
            aria-pressed={clapped}
            onClick={() => setClapped((now) => !now)}
            className={`option mt-3 border-[1.5px] border-[#8b96a0] ${clapped ? "bg-ink text-white" : "bg-white hover:border-ink"}`}
          >
            {clapped ? `You and ${CLAPS} others clapped` : `Clap, ${CLAPS}`}
          </button>
        </article>
      </div>
    </div>
  );
}
