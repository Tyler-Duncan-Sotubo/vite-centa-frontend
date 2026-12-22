import Image from "next/image";
import clockIn from "@/assets/phone/clock-in.webp";
import home from "@/assets/screens/home.webp";
import { SmartLink } from "@/components/ui/smart-link";
import { naira } from "@/lib/money";
import { payslip } from "@/lib/payroll";
import { LINKS } from "@/lib/site";
import styles from "./header.module.css";
import type { MenuCard, MenuKey, MenuLink } from "./menu";

type CardsProps = { cards: MenuCard[]; pathname: string };

type RowProps = { link: MenuLink; pathname: string; current: boolean };

function Row({ link, pathname, current }: RowProps) {
  const Icon = link.icon;
  const isFile = link.href.startsWith("/downloads/");
  // Opening the page you're already on would look like nothing happened, so go to the section.
  const toSection = link.section && (!link.lead || link.href === pathname);
  const href = toSection ? `${link.href}#${link.section}` : link.href;
  return (
    <li>
      <SmartLink
        href={href}
        className={styles.link}
        aria-current={current ? "page" : undefined}
        download={isFile || undefined}
      >
        <span className={styles.tile} style={{ background: link.tile ?? "#e3efef" }}>
          <Icon size={16} aria-hidden />
        </span>
        <span className={styles.linkLabel}>{link.label}</span>
        {link.isNew && <span className={styles.new}>New</span>}
      </SmartLink>
    </li>
  );
}

export function MenuCards({ cards, pathname }: CardsProps) {
  // Several rows can open the same page, so only one of them is marked.
  const onThisPage = cards.flatMap((card) => card.links).filter((link) => link.href === pathname);
  const currentRow = onThisPage.find((link) => link.lead) ?? onThisPage[0];
  return (
    <div className={styles.cards}>
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${styles.card} ${card.wide ? styles.wideCard : ""} ${card.tinted ? styles.tinted : ""}`}
        >
          <p className={styles.cardTitle}>{card.title}</p>
          <ul>
            {card.links.map((link) => (
              <Row key={link.label} link={link} pathname={pathname} current={link === currentRow} />
            ))}
          </ul>
          {card.more && (
            <SmartLink href={card.more.href} className={styles.more}>
              {card.more.label}
            </SmartLink>
          )}
        </div>
      ))}
    </div>
  );
}

const slip = payslip(500_000);

/** The tinted card with a picture, on the left of Products and Resources. */
export function MenuSide({ menu }: { menu: MenuKey }) {
  if (menu === "products") {
    return (
      <div className={styles.side}>
        <p className={styles.cardTitle}>All of CentaHR</p>
        <p>Records, payroll, leave, hiring and company chat, in one place your whole team can use.</p>
        <a href={LINKS.demo} className="button button-primary button-small">
          Book a demo
        </a>
        <div className={styles.devices}>
          <div className={styles.laptop}>
            <Image src={home} alt="The CentaHR home page on a laptop" sizes="210px" />
          </div>
          <div className={styles.laptopBase} />
          <div className={styles.phone}>
            <Image src={clockIn} alt="Clocking in on the phone app" sizes="56px" />
          </div>
        </div>
      </div>
    );
  }
  if (menu === "resources") {
    return (
      <div className={styles.side}>
        <p className={styles.cardTitle}>What will they take home?</p>
        <p>Type a salary and see what’s left after PAYE, pension and NHF.</p>
        <SmartLink href={LINKS.calculator} className="button button-primary button-small">
          Open the calculator
        </SmartLink>
        <div className={styles.slip}>
          <div>
            <span>Salary</span>
            <span>{naira(slip.gross)}</span>
          </div>
          <div>
            <span>PAYE</span>
            <span>{naira(slip.paye)}</span>
          </div>
          <div>
            <span>Pension</span>
            <span>{naira(slip.pension)}</span>
          </div>
          <div>
            <span>NHF</span>
            <span>{naira(slip.nhf)}</span>
          </div>
          <div>
            <span>Take home</span>
            <span>{naira(slip.net)}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
