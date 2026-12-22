import { PRODUCTS, type ProductKey } from "@/lib/products";
import { PageHero, type PageHeroProps } from "./page-hero";

type Props = Omit<PageHeroProps, "tint" | "tintInk"> & { product: ProductKey };

export function ProductHero({ product, ...hero }: Props) {
  const { tint, tintInk } = PRODUCTS[product];
  return <PageHero tint={tint} tintInk={tintInk} {...hero} />;
}
