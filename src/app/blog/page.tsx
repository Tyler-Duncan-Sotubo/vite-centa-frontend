import type { Metadata } from "next";
import { BlogHome } from "@/features/blog/blog-list";

export const metadata: Metadata = {
  title: "HR and payroll guides for Nigerian businesses",
  description:
    "Plain guides to PAYE, pension, leave, contracts, hiring and termination in Nigeria, with sample letters to copy and links to the law behind them.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <BlogHome
      title="HR and payroll guides for Nigerian businesses"
      text="What the law says, what to do about it, and letters you can copy. Where a rule comes from the law, we show you where."
    />
  );
}
