export const TOPICS = {
  trying: "Trying CentaHR",
  pricing: "Pricing",
  moving: "Moving our staff over",
  problem: "Something isn’t working",
  other: "Something else",
} as const;

export type Topic = keyof typeof TOPICS;
export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  topic: Topic;
  message: string;
};
export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

/** The most the backend takes, with room in the message for the topic above it. */
export const LIMITS = { name: 120, email: 254, phone: 40, message: 4000 };

const isTopic = (value: unknown): value is Topic =>
  typeof value === "string" && Object.hasOwn(TOPICS, value);

/** Tidies what someone typed, and says what still needs fixing. */
export function checkContact(typed: Record<string, unknown>) {
  const text = (key: string) => (typeof typed[key] === "string" ? typed[key].trim() : "");
  const values: ContactValues = {
    name: text("name").replace(/\s+/g, " "),
    email: text("email"),
    phone: text("phone"),
    topic: isTopic(typed.topic) ? typed.topic : "other",
    message: text("message"),
  };

  const errors: ContactErrors = {};
  if (!values.name) errors.name = "Tell us your name.";
  else if (values.name.length > LIMITS.name) errors.name = "Use a shorter name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email) || values.email.length > LIMITS.email)
    errors.email = "Enter an email we can reply to, like ada@company.com.";
  if (values.phone.length > LIMITS.phone) errors.phone = "Check this number. It’s too long.";
  if (!values.message) errors.message = "Write your message first.";
  else if (values.message.length > LIMITS.message)
    errors.message = "Keep your message under 4,000 characters.";
  return { values, errors };
}

/** What the backend's contact endpoint expects. It has no topic of its own, so that goes on top. */
export const toBackend = ({ name, email, phone, topic, message }: ContactValues) => ({
  name,
  email,
  ...(phone && { phone }),
  message: `About: ${TOPICS[topic]}\n\n${message}`,
});
