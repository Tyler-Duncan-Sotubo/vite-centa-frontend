import { type Article, TOPICS, articleHref } from "./blog.ts";
import { OFFICES } from "./offices.ts";
import { PLANS } from "./plans.ts";
import { LINKS, SUPPORT_EMAIL, address } from "./site.ts";

const COMPANY = {
  "@type": "Organization",
  "@id": address("/#company"),
  name: "CentaHR",
  url: address("/"),
  logo: address("/apple-icon.png"),
};
const company = { "@id": COMPANY["@id"] };

/** Who we are, what the site is called and what we sell. Goes on the home page only. */
export const homeFacts = (description: string) => [
  {
    ...COMPANY,
    alternateName: "Centa HR",
    email: SUPPORT_EMAIL,
    sameAs: [LINKS.linkedIn],
    address: OFFICES.map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.lines.join(", "),
      addressLocality: office.city,
      addressCountry: office.countryCode,
    })),
  },
  {
    "@type": "WebSite",
    "@id": address("/#site"),
    name: "CentaHR",
    alternateName: "Centa HR",
    url: address("/"),
    inLanguage: "en-NG",
    publisher: company,
  },
  {
    "@type": "SoftwareApplication",
    name: "CentaHR",
    description,
    url: address("/"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    downloadUrl: [LINKS.appStore, LINKS.googlePlay],
    publisher: company,
    offers: Object.values(PLANS).map(({ name, each, minimum }) => ({
      "@type": "Offer",
      name,
      url: address("/pricing"),
      description: `At least ₦${minimum.toLocaleString("en-NG")} a month`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: each,
        priceCurrency: "NGN",
        unitText: "person per month",
      },
    })),
  },
];

const trail = (steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: address(path),
  })),
});

/** What a guide is, who wrote it, when, and where it sits on the site. */
export function articleFacts(article: Article) {
  const topic = TOPICS[article.topic];
  const path = articleHref(article.slug);
  return [
    {
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated ?? article.published,
      mainEntityOfPage: address(path),
      articleSection: topic.name,
      inLanguage: "en-NG",
      author: COMPANY,
      publisher: COMPANY,
    },
    trail([
      ["Guides", "/blog"],
      [topic.name, articleHref(topic.slug)],
      [article.title, path],
    ]),
  ];
}
