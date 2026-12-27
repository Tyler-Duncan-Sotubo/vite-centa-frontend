/**
 * How a visitor reached the site, passed on to the sign-up page so CentaHR knows which ad or
 * link brought each new company. It travels in the sign-up link and nothing is saved on the
 * visitor's device, so no cookie choice is needed.
 */

/** Names an ad or a shared link gives itself. */
const LABELS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Ad networks add one of these to a click. Its value identifies a person's click, so only the name is kept. */
const AD_CLICKS = [
  "gclid",
  "gbraid",
  "wbraid",
  "gad_source",
  "gad_campaignid",
  "li_fat_id",
  "twclid",
  "ttclid",
  "msclkid",
  "fbclid",
];

const LONGEST = 100;

export type Arrival = Record<string, string>;

const bare = (host: string) => host.toLowerCase().replace(/^www\./, "");

function hostOf(address: string): string {
  try {
    return bare(new URL(address).hostname);
  } catch {
    return "";
  }
}

/** What the first page of a visit says about where the visitor came from. */
export function arrivalFrom(href: string, referrer: string): Arrival {
  const url = new URL(href);
  const arrival: Arrival = {};
  for (const label of LABELS) {
    const value = url.searchParams.get(label)?.trim().slice(0, LONGEST);
    if (value) arrival[label] = value;
  }
  for (const click of AD_CLICKS) if (url.searchParams.has(click)) arrival[click] = "1";

  const via = hostOf(referrer);
  if (via && via !== bare(url.hostname)) arrival.via = via.slice(0, LONGEST);
  arrival.page = url.pathname.slice(0, LONGEST);
  return arrival;
}

/** The sign-up link, carrying the arrival with it. */
export function withArrival(link: string, arrival: Arrival): string {
  const url = new URL(link);
  for (const [name, value] of Object.entries(arrival)) url.searchParams.set(name, value);
  return url.href;
}
