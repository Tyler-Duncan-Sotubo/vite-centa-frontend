import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import styles from "@/features/blog/article-body.module.css";
import { PayTable } from "@/features/blog/pay-table";
import { Template } from "@/features/blog/template";
import { slugify } from "@/lib/slug";

/** What the articles in src/content are drawn with. */
const components: MDXComponents = {
  h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>,
  a: ({ href = "", children }) => <SmartLink href={href}>{children}</SmartLink>,
  table: ({ children }) => (
    <div className={styles.table} role="region" aria-label="Table" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
  Note: ({ children }: { children: ReactNode }) => <div className={styles.note}>{children}</div>,
  PayTable,
  Template,
};

export const useMDXComponents = (): MDXComponents => components;
