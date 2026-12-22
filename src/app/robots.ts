import type { MetadataRoute } from "next";
import { address } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: address("/sitemap.xml"),
  };
}
