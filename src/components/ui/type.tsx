import type { ComponentProps, ReactNode } from "react";

/**
 * Heading widths are given in pixels at these sizes, then follow the text as it shrinks, so a
 * heading breaks in the same places on every laptop. Narrow screens use all the room they have.
 */
const H1_SIZE = 88;
const H2_SIZE = 58;
const follow = (width: number, size: number) => `max(${(width / size).toFixed(2)}em, 340px)`;

type HeadingProps = { children: ReactNode; width?: number; className?: string; id?: string };

export function H1({ children, width = 900, className = "", id }: HeadingProps) {
  return (
    <h1 id={id} className={`h1 ${className}`} style={{ maxWidth: follow(width, H1_SIZE) }}>
      {children}
    </h1>
  );
}

export function H2({ children, width = 720, className = "", id }: HeadingProps) {
  return (
    <h2 id={id} className={`h2 ${className}`} style={{ maxWidth: follow(width, H2_SIZE) }}>
      {children}
    </h2>
  );
}

export function H3({ children, className = "", ...props }: ComponentProps<"h3">) {
  return (
    <h3 className={`h3 ${className}`} {...props}>
      {children}
    </h3>
  );
}

type TextProps = {
  children: ReactNode;
  /** A colour from the page's palette. Grey unless told otherwise. */
  color?: string;
  width?: string;
  small?: boolean;
  className?: string;
};

export function Text({
  children,
  color = "var(--color-ink-2)",
  width = "54ch",
  small,
  className = "",
}: TextProps) {
  return (
    <p className={`${small ? "copy-small" : "copy"} ${className}`} style={{ color, maxWidth: width }}>
      {children}
    </p>
  );
}
