export const SITE_URL = "https://centahr.com";

/** What CentaHR is, in one line. Shown under the home page in search results. */
export const DESCRIPTION =
  "HR and payroll software for Nigerian businesses: PAYE, pension, leave, attendance and hiring in one place, with a company feed and staff chat. Free for 21 days.";
/** The full address of a page, for search engines. */
export const address = (path: string) => new URL(path, SITE_URL).href;

export const SUPPORT_EMAIL = "support@centahr.com";

export const LINKS = {
  trial: "https://app.centahr.com/signup",
  signIn: "https://app.centahr.com/login",
  demo: "https://calendly.com/centapayroll/book-a-demo",
  help: "https://support.centahr.com",
  googlePlay: "https://play.google.com/store/apps/details?id=com.centa.ess",
  /** No country in the address, so Apple opens the visitor's own store. */
  appStore: "https://apps.apple.com/app/centa-hr/id6832859329",
  calculator: "/#salary",
  linkedIn: "https://www.linkedin.com/company/centa-hr/",
};

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
