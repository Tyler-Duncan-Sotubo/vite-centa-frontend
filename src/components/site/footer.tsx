import { SmartLink } from "@/components/ui/smart-link";
import { PRODUCT_LIST } from "@/lib/products";
import { OFFICES } from "@/lib/offices";
import { LINKS } from "@/lib/site";
import { SOLUTION_LIST } from "@/lib/solutions";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Products",
    links: [
      ...PRODUCT_LIST.map(({ name, href }) => ({ label: name, href })),
      { label: "Integrations", href: "/integrations" },
    ],
  },
  { title: "Solutions", links: SOLUTION_LIST.map(({ name, href }) => ({ label: name, href })) },
  {
    title: "Resources",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Help centre", href: LINKS.help },
      { label: "PAYE and pension templates", href: "/tools" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
      { label: "Data protection", href: "/data-protection" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark bg-panel px-[clamp(20px,5vw,80px)] pb-14 text-panel-ink">
      <div className="wrap flex flex-wrap gap-x-12 gap-y-8 border-t border-[#2c5a60] pt-10">
        <div className="flex-[2_1_260px] text-cream [--logo-hr:#fbf7ef]">
          <Logo size={30} />
          <address className="not-italic">
            {OFFICES.map((office) => (
              <p key={office.city} className="mt-4">
                <strong>{office.city}</strong>
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </address>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex-[1_1_160px]">
            <p className="mb-2 font-semibold text-cream">{column.title}</p>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <SmartLink
                    href={link.href}
                    className="block py-[7px] underline-offset-4 hover:text-cream hover:underline"
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
