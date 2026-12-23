import type { CSSProperties } from "react";
import { type Article, TOPICS } from "@/lib/blog";
import styles from "./cover.module.css";
import { HEIGHT, WIDTH, shapes } from "./marks";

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
