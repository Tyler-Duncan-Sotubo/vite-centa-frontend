import type { CSSProperties } from "react";
import { type Article, type Marks, TOPICS } from "@/lib/blog";
import styles from "./cover.module.css";

const WIDTH = 88;
const HEIGHT = 22;
const GAP = 1.1;

type Shape = { x: number; y: number; width: number; height: number; filled: boolean };

function shapes(marks: Marks): Shape[] {
  if ("bars" in marks) {
    const most = Math.max(...marks.bars);
    return marks.bars.map((value, i) => {
      const height = Math.max(0.9, (value / most) * HEIGHT);
      return { x: i * (8 + GAP), y: HEIGHT - height, width: 8, height, filled: true };
    });
  }
  const { squares, columns, filled, skip = 0 } = marks;
  const rows = Math.ceil((squares + skip) / columns);
  const size = Math.min(10, (HEIGHT - (rows - 1) * GAP) / rows);
  return Array.from({ length: squares }, (_, i) => ({
    x: ((i + skip) % columns) * (size + GAP),
    y: Math.floor((i + skip) / columns) * (size + GAP),
    width: size,
    height: size,
    filled: filled.includes(i + 1),
  }));
}

type CoverProps = { article: Article; bg?: string; className?: string };

/** An article's cover: its most useful fact, and a small drawing of it. */
export function Cover({ article, bg, className = "" }: CoverProps) {
  const { tint, tintInk } = TOPICS[article.topic];
  const { fact, caption, marks } = article.cover;
  return (
    <div
      aria-hidden
      className={`${styles.cover} ${className}`}
      style={{ background: bg ?? tint, color: tintInk }}
    >
      <div className={styles.inner}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={styles.marks}>
          {shapes(marks).map(({ filled, ...box }, i) => (
            <rect
              key={i}
              {...box}
              rx={0.9}
              className={`${styles.mark} ${filled ? styles.filled : ""}`}
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </svg>
        <div>
          <p
            className={styles.fact}
            style={{ "--fit": Math.min(23, 156 / fact.length) } as CSSProperties}
          >
            {fact}
          </p>
          <p className={styles.caption}>{caption}</p>
        </div>
      </div>
    </div>
  );
}
