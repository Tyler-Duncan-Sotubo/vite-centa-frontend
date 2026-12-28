import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { arrivalFrom, withArrival } from "./arrival.ts";
import { ARTICLES, TOPIC_LIST, readNext } from "./blog.ts";
import { clockIn, hoursAhead } from "./clock.ts";
import { checkContact, toBackend } from "./contact.ts";
import { articleFacts, homeFacts } from "./facts.ts";
import { MOVED } from "./moved.ts";
import { PAGES } from "./pages.ts";
import { easter, holidayName, nextPaydays, settle } from "./paydays.ts";
import { payslip, yearlyPaye } from "./payroll.ts";
import { type NeedId, bill, monthlyPrice, planFor, planReason } from "./plans.ts";
import { slugify } from "./slug.ts";
import { UNFINISHED } from "./unfinished.ts";

const needs = (...ids: NeedId[]) => new Set(ids);

test("₦500,000 takes home ₦394,495, as the site says", () => {
  const slip = payslip(500_000);
  assert.equal(Math.round(slip.pension), 34_000);
  assert.equal(Math.round(slip.nhf), 6_250);
  assert.equal(Math.round(slip.paye), 65_255);
  assert.equal(Math.round(slip.net), 394_495);
});

test("PAYE starts after ₦800,000 a year and climbs through every band", () => {
  assert.equal(yearlyPaye(0), 0);
  assert.equal(yearlyPaye(800_000), 0);
  assert.equal(yearlyPaye(3_000_000), 330_000);
  assert.equal(yearlyPaye(12_000_000), 1_950_000);
  assert.equal(yearlyPaye(25_000_000), 4_680_000);
  assert.equal(yearlyPaye(50_000_000), 10_430_000);
  assert.equal(yearlyPaye(60_000_000), 12_930_000);
});

test("no salary, no deductions", () => {
  assert.deepEqual(payslip(0), { gross: 0, paye: 0, pension: 0, nhf: 0, net: 0 });
});

test("the minimum stops mattering at 19 people on Starter, 14 on Growth and 16 on Pro", () => {
  assert.equal(monthlyPrice("starter", 18), 15_000);
  assert.equal(monthlyPrice("starter", 19), 15_200);
  assert.equal(monthlyPrice("growth", 13), 20_000);
  assert.equal(monthlyPrice("growth", 14), 21_000);
  assert.equal(monthlyPrice("pro", 15), 40_000);
  assert.equal(monthlyPrice("pro", 16), 40_000);
  assert.equal(monthlyPrice("pro", 17), 42_500);
});

test("a yearly bill charges ten months", () => {
  const yearly = bill("growth", 25, "yearly");
  assert.equal(yearly.month, 37_500);
  assert.equal(yearly.total, 375_000);
  assert.equal(yearly.twelveMonths - yearly.saving, yearly.total);
  assert.equal(bill("growth", 25, "monthly").total, 37_500);
});

test("a bill's lines add up to its total", () => {
  for (const plan of ["starter", "growth", "pro"] as const) {
    for (let people = 1; people <= 250; people++) {
      const b = bill(plan, people, "monthly");
      assert.equal(b.subtotal + b.topUp, b.total);
    }
  }
});

test("the plan follows what the visitor picks", () => {
  assert.equal(planFor(needs()), "starter");
  assert.equal(planFor(needs("payroll", "assets")), "growth");
  assert.equal(planFor(needs("payroll", "benefits")), "pro");
  assert.equal(planReason(needs("payroll")), "Payroll comes with Growth.");
  assert.equal(planReason(needs("payroll", "claims")), "Payroll and claims come with Growth.");
  assert.equal(planReason(needs("claims")), "Claims come with Growth.");
  assert.equal(
    planReason(needs("hiring", "goals", "benefits")),
    "Hiring, appraisals and benefits come with Pro.",
  );
});

test("Easter falls where the calendar says", () => {
  assert.equal(easter(2026).toISOString().slice(0, 10), "2026-04-05");
  assert.equal(easter(2027).toISOString().slice(0, 10), "2027-03-28");
  assert.equal(easter(2028).toISOString().slice(0, 10), "2028-04-16");
});

test("a payday never lands on a weekend or a holiday", () => {
  // 31 January 2027 is a Sunday.
  const sunday = settle(new Date("2027-01-31T00:00:00Z"));
  assert.equal(sunday.date.toISOString().slice(0, 10), "2027-01-29");
  assert.equal(sunday.movedFrom, "Sunday 31");
  // Easter Monday 2027 goes back over the weekend and Good Friday to Thursday.
  const easterMonday = settle(new Date("2027-03-29T00:00:00Z"));
  assert.equal(easterMonday.date.toISOString().slice(0, 10), "2027-03-25");
  assert.equal(easterMonday.movedFrom, "Easter Monday");
});

test("six paydays, in order, none before today", () => {
  for (const frequency of ["monthly", "twice", "fortnight", "weekly"] as const) {
    for (const today of ["2026-12-21", "2027-01-01", "2027-01-31", "2028-02-29"]) {
      const days = nextPaydays(today, frequency);
      assert.equal(days.length, 6);
      assert.equal(new Set(days.map((d) => d.key)).size, 6);
      assert.ok(days.every((d) => d.weekday !== "Saturday" && d.weekday !== "Sunday"));
    }
  }
  assert.deepEqual(
    nextPaydays("2026-12-21", "monthly").map((d) => `${d.day} ${d.month}`),
    ["31 December", "29 January", "26 February", "31 March", "30 April", "31 May"],
  );
});

test("Lagos is an hour ahead of Croydon in winter and level in summer", () => {
  const winter = Date.UTC(2026, 0, 15, 23, 30);
  const summer = Date.UTC(2026, 6, 15, 12, 0);
  assert.equal(hoursAhead("Africa/Lagos", "Europe/London", winter), 1);
  assert.equal(hoursAhead("Africa/Lagos", "Europe/London", summer), 0);
  assert.equal(hoursAhead("Europe/London", "Africa/Lagos", winter), -1);
  assert.deepEqual(clockIn("Africa/Lagos", winter), {
    time: "00:30",
    weekday: "Friday",
    hour: 0,
    minute: 30,
    daytime: false,
  });
});

test("a contact message is tidied, checked and given its topic", () => {
  const typed = {
    name: "  Ada \n Obi ",
    email: " ada@company.ng ",
    phone: "",
    topic: "moving",
    message: " Hello ",
  };
  const { values, errors } = checkContact(typed);
  assert.deepEqual(errors, {});
  assert.deepEqual(toBackend(values), {
    name: "Ada Obi",
    email: "ada@company.ng",
    message: "About: Moving our staff over\n\nHello",
  });
});

test("a contact message that can't be answered is sent back", () => {
  assert.deepEqual(Object.keys(checkContact({}).errors), ["name", "email", "message"]);
  for (const email of ["ada", "ada@company", "ada @company.ng", "@company.ng"])
    assert.ok(checkContact({ name: "Ada", email, message: "Hi" }).errors.email, email);
  assert.ok(checkContact({ name: "Ada", email: "a@b.ng", message: "x".repeat(4001) }).errors.message);
  assert.equal(checkContact({ topic: "toString" }).values.topic, "other");
});

const CONTENT = new URL("../content/blog/", import.meta.url);
const articleFile = (slug: string) => readFileSync(new URL(`${slug}.mdx`, CONTENT), "utf8");

test("every article is on the list, and everything on the list is written", () => {
  const files = readdirSync(CONTENT).map((name) => name.replace(/\.mdx$/, ""));
  assert.deepEqual(files.sort(), ARTICLES.map(({ slug }) => slug).sort());
});

test("no two blog pages share an address", () => {
  const slugs = [...TOPIC_LIST, ...ARTICLES].map(({ slug }) => slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("an article's headings can all be linked to", () => {
  for (const { slug } of ARTICLES) {
    const headings = [...articleFile(slug).matchAll(/^## (.+)$/gm)].map(([, text]) => text);
    assert.ok(headings.length >= 4, slug);
    assert.ok(headings.every((text) => !/[*_`[<{]/.test(text)), `${slug}: plain words only`);
    assert.equal(new Set(headings.map(slugify)).size, headings.length, slug);
  }
});

test("newest articles come first, and nothing was updated before it was published", () => {
  const dates = ARTICLES.map(({ published }) => published);
  assert.deepEqual(dates, [...dates].sort().reverse());
  for (const { published, updated } of ARTICLES) assert.ok(!updated || updated >= published);
});

test("there are always three more to read on the same topic, and every article gets its turn", () => {
  const suggested = new Set<string>();
  for (const article of ARTICLES) {
    const next = readNext(article);
    assert.equal(new Set(next).size, 3);
    assert.ok(!next.includes(article));
    for (const { topic, slug } of next) {
      assert.equal(topic, article.topic);
      suggested.add(slug);
    }
  }
  assert.equal(suggested.size, ARTICLES.length);
});

test("titles and descriptions fit in search results, and no two are the same", () => {
  for (const { slug, title, description, answer } of ARTICLES) {
    assert.ok(title.length <= 75, `${slug}: title is ${title.length}`);
    assert.ok(description.length >= 80 && description.length <= 165, `${slug}: ${description.length}`);
    assert.ok(answer.length <= 330, `${slug}: answer is ${answer.length}`);
  }
  assert.equal(new Set(ARTICLES.map(({ title }) => title)).size, ARTICLES.length);
  assert.equal(new Set(ARTICLES.map(({ description }) => description)).size, ARTICLES.length);
});

test("articles link to each other, and only to pages that are written", () => {
  const pages = new Set([...TOPIC_LIST, ...ARTICLES].map(({ slug }) => slug));
  for (const { slug } of ARTICLES) {
    const links = [...articleFile(slug).matchAll(/\]\(\/blog\/([\w-]+)/g)].map(([, to]) => to);
    assert.ok(links.length > 0, `${slug} links to nothing`);
    for (const to of links) assert.ok(pages.has(to) && to !== slug, `${slug} links to ${to}`);
  }
});

test("the PAYE article's worked example matches the payroll sums", () => {
  const text = articleFile("paye-calculation-nigeria");
  const say = (value: number) => `₦${Math.round(value).toLocaleString("en-NG")}`;
  const slip = payslip(500_000);
  const taxable = (slip.gross - slip.pension - slip.nhf) * 12;
  for (const amount of [taxable, yearlyPaye(taxable), slip.paye, slip.net]) {
    assert.ok(text.includes(say(amount)), say(amount));
  }
  // ₦1.5 million of rent gives ₦300,000 of relief.
  assert.equal(Math.round(yearlyPaye(taxable) - yearlyPaye(taxable - 300_000)), 54_000);
});

test("dates in the articles fall on the weekday they say", () => {
  const months = "January February March April May June July August September October November December";
  const day = "Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday";
  const isDay = (date: string, month: string, year: number, weekday: string) => {
    const at = new Date(Date.UTC(year, months.split(" ").indexOf(month), Number(date)));
    assert.equal(at.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long" }), weekday);
  };
  // "| 26 March | Friday | Good Friday |"
  const holidays = [
    ...articleFile("public-holidays-nigeria-2027").matchAll(
      new RegExp(`^\\| (\\d+) (\\w+) \\| (${day}) \\| (.+) \\|$`, "gm"),
    ),
  ];
  assert.equal(holidays.length, 8);
  for (const [, date, month, weekday, name] of holidays) {
    isDay(date, month, 2027, weekday);
    const at = new Date(Date.UTC(2027, months.split(" ").indexOf(month), Number(date)));
    assert.equal(holidayName(at), name);
  }
  // "| Friday 8 January | December's PAYE |"
  const deadlines = [
    ...articleFile("payroll-deadlines-nigeria").matchAll(new RegExp(`^\\| (${day}) (\\d+) (\\w+) \\|`, "gm")),
  ];
  assert.equal(deadlines.length, 4);
  for (const [, weekday, date, month] of deadlines) isDay(date, month, 2027, weekday);
});

/** The addresses of the pages in src/app, apart from the ones made from a list. */
const pagesInApp = () => {
  const app = new URL("../app/", import.meta.url);
  return readdirSync(app, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith("page.tsx") && !file.includes("["))
    .map((file) => `/${file.replace(/\/?page\.tsx$/, "")}`);
};

test("the sitemap lists every page once", () => {
  const listed = PAGES.map(({ path }) => path);
  assert.equal(new Set(listed).size, listed.length);
  assert.deepEqual(
    pagesInApp().filter((path) => !listed.includes(path)),
    [],
  );
});

test("the sitemap leaves out pages we haven't written", () => {
  for (const path of Object.keys(UNFINISHED)) {
    assert.ok(!PAGES.some((page) => page.path === `/${path}`), path);
  }
});

test("every old address goes straight to a finished page", () => {
  const listed = PAGES.map(({ path }) => path);
  for (const [from, to] of Object.entries(MOVED)) {
    assert.ok(listed.includes(to), `${from} goes to ${to}`);
    assert.ok(!listed.includes(from), `${from} is a page and an old address`);
  }
});

test("guide titles and descriptions fit in search results", () => {
  const titles = ARTICLES.map(({ title, searchTitle }) => searchTitle ?? title);
  assert.equal(new Set(titles).size, titles.length);
  for (const title of titles) assert.ok(title.length < 65, `${title.length}: ${title}`);
  for (const { slug, description } of ARTICLES) {
    assert.ok(description.length >= 100 && description.length <= 160, slug);
  }
});

test("what search engines read about us matches the site", () => {
  const [company, site, app] = homeFacts("HR software") as Record<string, unknown>[];
  assert.equal(company.url, "https://centahr.com/");
  assert.equal(site.name, "CentaHR");
  assert.deepEqual(
    (app.offers as { priceSpecification: { price: number } }[]).map((o) => o.priceSpecification.price),
    [800, 1_500, 2_500],
  );
  const [facts, trail] = articleFacts(ARTICLES[0]) as Record<string, unknown>[];
  assert.equal(facts.headline, ARTICLES[0].title);
  assert.equal((trail.itemListElement as unknown[]).length, 3);
});

test("a sign-up link says which ad or link brought the visitor", () => {
  const ad = arrivalFrom(
    "https://centahr.com/pricing?utm_source=google&utm_medium=cpc&utm_campaign=payroll&gclid=Cj0abc&secret=x",
    "https://www.google.com/search",
  );
  assert.deepEqual(ad, {
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "payroll",
    // The click's own ID is left behind: only that there was one matters.
    gclid: "1",
    via: "google.com",
    page: "/pricing",
  });
  const link = new URL(withArrival("https://app.centahr.com/signup", ad));
  assert.equal(link.origin + link.pathname, "https://app.centahr.com/signup");
  assert.deepEqual(Object.fromEntries(link.searchParams), ad);
});

test("a visit nobody sent, or from the site itself, names no sender", () => {
  assert.deepEqual(arrivalFrom("https://centahr.com/", ""), { page: "/" });
  assert.deepEqual(arrivalFrom("https://centahr.com/blog", "https://www.centahr.com/"), { page: "/blog" });
  const long = arrivalFrom(`https://centahr.com/?utm_campaign=${"a".repeat(500)}`, "not an address");
  assert.equal(long.utm_campaign.length, 100);
  assert.equal(long.via, undefined);
});
