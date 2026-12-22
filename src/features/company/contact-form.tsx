"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import {
  type ContactErrors,
  type ContactValues,
  LIMITS,
  TOPICS,
  type Topic,
  checkContact,
} from "@/lib/contact";
import { SUPPORT_EMAIL } from "@/lib/site";

const BOX =
  "mt-1.5 block w-full rounded-xl border-[1.5px] border-[#8794a0] bg-white px-4 text-[17px] text-ink aria-invalid:border-[#b3392c]";
const LABEL = "block text-[16px] font-semibold";

type FieldProps = {
  name: keyof ContactErrors;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
};

function Problem({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-[15px] font-semibold text-[#a32e22]">
      {children}
    </p>
  );
}

function Field({ name, label, error, type = "text", autoComplete, optional }: FieldProps) {
  return (
    <div className="min-w-0 flex-[1_1_220px]">
      <label htmlFor={name} className={LABEL}>
        {label}
        {optional && <span className="font-normal text-ink-2"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={LIMITS[name]}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-problem` : undefined}
        className={`${BOX} min-h-[52px]`}
      />
      <Problem id={`${name}-problem`}>{error}</Problem>
    </div>
  );
}

const pop = (delay: number) => ({
  initial: { opacity: 0, y: 46, scale: 0.86 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: "spring", duration: 0.75, bounce: 0.34, delay } as const,
});

const focus = (node: HTMLElement | null) => node?.focus();

/** The message they sent and our answer, as a chat. */
function Sent({ values, again }: { values: ContactValues; again: () => void }) {
  return (
    <div className="flex min-h-[420px] flex-col justify-between gap-10">
      <div className="flex flex-col gap-4">
        <motion.p
          {...pop(0)}
          className="line-clamp-6 max-w-[85%] self-end whitespace-pre-line break-words rounded-[22px] rounded-br-md bg-teal px-5 py-3.5 text-[17px] leading-normal text-white"
          style={{ originX: 1, originY: 1 }}
        >
          {values.message}
        </motion.p>
        <motion.div
          {...pop(0.45)}
          className="max-w-[85%] self-start rounded-[22px] rounded-bl-md bg-mist px-5 py-3.5"
          style={{ originX: 0, originY: 1 }}
        >
          <h2 id="sent" ref={focus} tabIndex={-1} className="text-[17px] font-semibold outline-none">
            Thanks, {values.name.split(" ")[0]}. We’ve got your message.
          </h2>
          <p className="mt-1 break-words text-[17px] leading-normal">
            We’ll reply to {values.email}.
          </p>
        </motion.div>
      </div>
      <button type="button" onClick={again} className="button button-outline self-start">
        Send another message
      </button>
    </div>
  );
}

export function ContactForm() {
  const [topic, setTopic] = useState<Topic>("trying");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"writing" | "sending" | "failed">("writing");
  const [sent, setSent] = useState<ContactValues | null>(null);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const typed = Object.fromEntries(new FormData(form));
    const { values, errors: found } = checkContact(typed);
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    setStatus("sending");
    const worked = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(typed),
    }).then(
      (answer) => answer.ok,
      () => false,
    );
    setStatus(worked ? "writing" : "failed");
    if (worked) setSent(values);
  };

  return (
    <div className="overflow-hidden rounded-[26px] bg-white p-[clamp(22px,3vw,40px)] text-ink">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div key="sent" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
            <Sent values={sent} again={() => setSent(null)} />
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={send}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            // Folds up and flies off, like a message being sent.
            exit={{ opacity: 0, y: -260, scale: 0.32, rotate: -5 }}
            transition={{ duration: 0.45, ease: [0.5, 0, 0.75, 0] }}
            className="flex flex-col gap-5"
          >
            <fieldset>
              <legend className={LABEL}>What’s it about?</legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {Object.entries(TOPICS).map(([key, label]) => (
                  <label
                    key={key}
                    className={`relative inline-flex min-h-[44px] cursor-pointer items-center rounded-[40px] border-[1.5px] px-[18px] text-[16px] font-semibold transition-colors duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-teal ${key === topic ? "border-teal bg-teal text-white" : "border-[#8794a0] hover:border-ink"}`}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={key}
                      checked={key === topic}
                      onChange={() => setTopic(key as Topic)}
                      className="absolute inset-0 cursor-pointer opacity-0"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-wrap gap-5">
              <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
              <Field
                name="email"
                label="Work email"
                type="email"
                autoComplete="email"
                error={errors.email}
              />
            </div>
            <Field
              name="phone"
              label="Phone or WhatsApp"
              type="tel"
              autoComplete="tel"
              optional
              error={errors.phone}
            />

            <div>
              <label htmlFor="message" className={LABEL}>
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={LIMITS.message}
                required
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "message-problem" : "message-hint"}
                className={`${BOX} py-3 leading-normal`}
              />
              <Problem id="message-problem">{errors.message}</Problem>
              <p id="message-hint" aria-live="polite" className="mt-1.5 text-[15px] text-ink-2">
                {topic === "problem"
                  ? "Include your company’s name and what you were doing when it went wrong."
                  : "How many people work for you, and what do you use today?"}
              </p>
            </div>

            {/* Out of sight, for bots that fill in every box. */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {status === "failed" && (
              <p role="alert" className="rounded-xl bg-[#ffe6e2] px-4 py-3 text-[16px] leading-normal">
                Your message didn’t send. Try again, or email{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline underline-offset-4">
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="submit"
                aria-disabled={status === "sending"}
                className="button button-primary min-w-[164px]"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="min-w-0 flex-[1_1_220px] text-[15px] leading-normal text-ink-2">
                We only use your details to reply. See our{" "}
                <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-ink">
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
