import type { ReactNode } from "react";
import { H2, Text } from "./type";

const DARK = new Set(["var(--color-panel)", "var(--color-deep)", "#0a1c20"]);

type SectionProps = {
  children: ReactNode;
  /** Any CSS colour. Dark ones switch the text and focus colours. */
  bg?: string;
  id?: string;
  className?: string;
};

export function Section({ children, bg = "#ffffff", id, className = "" }: SectionProps) {
  const dark = DARK.has(bg);
  return (
    <section
      id={id}
      className={`section ${dark ? "on-dark text-cream" : "text-ink"} ${className}`}
      style={{ background: bg }}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

type SectionHeadProps = {
  title: ReactNode;
  text: ReactNode;
  titleWidth?: number;
  textWidth?: string;
  textColor?: string;
  className?: string;
};

/** Heading on the left, one sentence on the right. */
export function SectionHead({
  title,
  text,
  titleWidth,
  textWidth = "46ch",
  textColor,
  className = "",
}: SectionHeadProps) {
  return (
    <div className={`head ${className}`}>
      <H2 width={titleWidth}>{title}</H2>
      <Text width={textWidth} color={textColor}>
        {text}
      </Text>
    </div>
  );
}

type SplitProps = {
  title: ReactNode;
  text: ReactNode;
  children: ReactNode;
  textColor?: string;
  /** Puts the picture first. */
  flip?: boolean;
  /** How much wider the picture is than the words. */
  grow?: number;
};

/** Words beside a picture. */
export function Split({ title, text, children, textColor, flip, grow = 1.7 }: SplitProps) {
  const words = (
    <div className="stack" style={{ flex: "1 1 320px" }}>
      <H2>{title}</H2>
      <Text color={textColor}>{text}</Text>
    </div>
  );
  const picture = (
    <div className="min-w-0" style={{ flex: `${grow} 1 min(520px, 100%)` }}>
      {children}
    </div>
  );
  return (
    <div className="split">
      {flip ? picture : words}
      {flip ? words : picture}
    </div>
  );
}
