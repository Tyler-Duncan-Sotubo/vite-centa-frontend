import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternal } from "@/lib/site";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Next's Link for our own pages, a plain anchor for files and other sites. */
export function SmartLink({ href, ...props }: Props) {
  if (isExternal(href) || href.startsWith("/downloads/")) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
