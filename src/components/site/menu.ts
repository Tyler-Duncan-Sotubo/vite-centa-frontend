import {
  BookOpen,
  Briefcase,
  Building,
  Cake,
  Calculator,
  CalendarCheck,
  CalendarDays,
  CircleQuestionMark,
  Clapperboard,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  GraduationCap,
  HeartHandshake,
  Info,
  Landmark,
  type LucideIcon,
  Mail,
  MapPin,
  MessagesSquare,
  MonitorPlay,
  Newspaper,
  Phone,
  Plug,
  Quote,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  Table,
  Tags,
  Target,
  TreePalm,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";
import { courseId } from "@/lib/courses";
import { PRODUCTS, type ProductKey } from "@/lib/products";
import { LINKS } from "@/lib/site";
import { SOLUTIONS, type SolutionKey } from "@/lib/solutions";

export type MenuLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** The part of the page this link is about, for pages with more than one link. */
  section?: string;
  /** Opens the page at the top, unless you're already on it. Then it goes to its section. */
  lead?: boolean;
  /** Colour of the square behind the icon. */
  tile?: string;
  isNew?: boolean;
};

export type MenuCard = {
  title: string;
  links: MenuLink[];
  more?: { label: string; href: string };
  /** Twice as wide, with two columns of links. */
  wide?: boolean;
  tinted?: boolean;
};

export type MenuKey = "products" | "solutions" | "resources";

const product = (
  label: string,
  icon: LucideIcon,
  key: ProductKey,
  section: string,
  extra: Pick<MenuLink, "lead" | "isNew"> = {},
): MenuLink => ({
  label,
  icon,
  section,
  href: PRODUCTS[key].href,
  tile: PRODUCTS[key].tile,
  ...extra,
});

const LEAD = { lead: true };

const link = (label: string, icon: LucideIcon, href: string, tile?: string): MenuLink => ({
  label,
  icon,
  href,
  tile,
});

const solution = (icon: LucideIcon, key: SolutionKey): MenuLink => ({
  label: SOLUTIONS[key].name,
  icon,
  href: SOLUTIONS[key].href,
  tile: SOLUTIONS[key].tint,
});

const course = (label: string) => product(label, GraduationCap, "learning", courseId(label));

const help = (label: string, article: string) =>
  link(label, BookOpen, `${LINKS.help}/${article}`);

export const MENU: Record<MenuKey, { label: string; cards: MenuCard[] }> = {
  products: {
    label: "Products",
    cards: [
      {
        title: "People and growth",
        links: [
          product("Staff records", FolderOpen, "people", "records", LEAD),
          product("Onboarding", ClipboardCheck, "people", "onboarding"),
          product("Hiring", Briefcase, "hiring", "hire", LEAD),
          product("Goals and appraisals", Target, "growth", "goals", LEAD),
          product("1-on-1s", CalendarCheck, "growth", "one-on-ones"),
          product("Courses for your team", GraduationCap, "learning", "courses", LEAD),
        ],
      },
      {
        title: "Time and pay",
        links: [
          product("Attendance", Clock, "time", "attendance", LEAD),
          product("Leave", TreePalm, "time", "leave"),
          product("Rotas", CalendarDays, "time", "rotas"),
          product("Payroll", Wallet, "pay", "payroll", LEAD),
          product("PAYE, pension and NHF", Landmark, "pay", "tax"),
          product("Claims and advances", Receipt, "pay", "claims"),
        ],
      },
      {
        title: "Culture and chat",
        links: [
          product("Company chat", MessagesSquare, "culture", "chat", { isNew: true }),
          product("Company feed", Newspaper, "culture", "feed", LEAD),
          product("Shoutouts", HeartHandshake, "culture", "shoutouts"),
          product("Birthdays", Cake, "culture", "birthdays"),
          product("Phone app", Smartphone, "app", "monday", LEAD),
          link("Integrations", Plug, "/integrations", "#e6f0c0"),
        ],
      },
    ],
  },
  solutions: {
    label: "Solutions",
    cards: [
      {
        title: "Who you are",
        links: [
          solution(Store, "owners"),
          solution(Users, "hr"),
          solution(Table, "spreadsheets"),
          solution(MapPin, "branches"),
        ],
      },
      {
        title: "Your kind of business",
        links: [
          solution(ShoppingBag, "shops"),
          solution(Clapperboard, "media"),
          solution(Utensils, "restaurants"),
          solution(Building, "offices"),
        ],
      },
      {
        title: "Useful links",
        tinted: true,
        links: [
          link("Book a demo", MonitorPlay, LINKS.demo, "#ffffff"),
          link("Talk to us", Phone, "/contact", "#ffffff"),
          link("Customer stories", Quote, "/customers", "#ffffff"),
          link("Why CentaHR", CircleQuestionMark, "/why-centahr", "#ffffff"),
          { ...link("Compare plans", Tags, "/pricing", "#ffffff"), section: "plans" },
        ],
      },
    ],
  },
  resources: {
    label: "Resources",
    cards: [
      {
        title: "The CentaHR blog",
        links: [
          link("Payroll and tax", FileText, "/blog/payroll-and-tax"),
          link("Leave and absence", FileText, "/blog/leave-and-absence"),
          link("Hiring", FileText, "/blog/hiring"),
          link("Managing people", FileText, "/blog/managing-people"),
        ],
        more: { label: "View all articles", href: "/blog" },
      },
      {
        title: "Help centre",
        links: [
          help("Set up your company", "getting-started/set-up-your-company"),
          help("Add your employees", "getting-started/add-employees"),
          help("Run payroll", "payroll/use/run-payroll"),
          help("Clock in and out", "attendance/employee-clock-in-out"),
        ],
        more: { label: "Visit the help centre", href: LINKS.help },
      },
      {
        title: "Free tools",
        links: [
          link("Salary calculator", Calculator, LINKS.calculator),
          link("PAYE template", FileSpreadsheet, "/downloads/tax_template.xlsx"),
          link("Pension template", FileSpreadsheet, "/downloads/pension_template.xlsx"),
          link("NHF template", FileSpreadsheet, "/downloads/nhf_template.xlsx"),
        ],
        more: { label: "View all tools", href: "/tools" },
      },
      {
        title: "Courses in CentaHR",
        wide: true,
        links: [
          course("Health and Safety at Work"),
          course("New Manager Essentials"),
          course("Respect at Work"),
          course("Payroll Compliance for HR"),
          course("Discipline and Grievances"),
          course("Data Protection (NDPA)"),
        ],
        more: { label: "See all 18 courses", href: `${PRODUCTS.learning.href}#courses` },
      },
      {
        title: "Company",
        links: [
          link("About us", Info, "/about"),
          link("Contact us", Mail, "/contact"),
          link("Data protection", ShieldCheck, "/data-protection"),
        ],
      },
    ],
  },
};
