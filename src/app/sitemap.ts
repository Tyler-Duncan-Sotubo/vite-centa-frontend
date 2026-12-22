import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { address } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, changed }) => ({ url: address(path), lastModified: changed }));
}
