import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { MOVED } from "./src/lib/moved";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: { qualities: [75, 85] },
  async redirects() {
    return Object.entries(MOVED).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

/** Articles are written in Markdown, in src/content. */
const withArticles = createMDX({ options: { remarkPlugins: ["remark-gfm"] } });

export default withArticles(nextConfig);
