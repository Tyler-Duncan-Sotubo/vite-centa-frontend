import type { ReactNode } from "react";
import { TryAndDemo } from "@/components/ui/cta";
import { H1, Text } from "@/components/ui/type";

export type PageHeroProps = {
  /** Page background, and the text colour that reads well on it. */
  tint: string;
  tintInk: string;
  title: string;
  text: string;
  titleWidth: number;
  textWidth?: string;
  /** Replaces the two buttons. */
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Title on the left, one sentence and the buttons on the right, then something to look at. */
export function PageHero({
  tint,
  tintInk,
  title,
  text,
  titleWidth,
  textWidth = "38ch",
  actions = <TryAndDemo />,
  className = "",
  children,
}: PageHeroProps) {
  return (
    <section className={`section hero ${className}`} style={{ background: tint }}>
      <div className="wrap">
        <div className="head">
          <H1 width={titleWidth}>{title}</H1>
          <div className="stack">
            <Text color={tintInk} width={textWidth}>
              {text}
            </Text>
            {actions}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
