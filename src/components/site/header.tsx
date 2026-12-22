"use client";

import { User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, type MouseEvent, useEffect, useRef, useState } from "react";
import { TRIAL_LABEL } from "@/components/ui/cta";
import { PRODUCTS } from "@/lib/products";
import { LINKS } from "@/lib/site";
import styles from "./header.module.css";
import { Logo } from "./logo";
import { MENU, type MenuKey } from "./menu";
import { MenuCards, MenuSide } from "./menu-cards";

type Open = MenuKey | "sheet" | null;

type PlainLink = { label: string; href: string };

/** The bar from left to right. A name opens a menu, and the rest go straight to a page. */
const ORDER: (MenuKey | PlainLink)[] = [
  "products",
  { label: "Culture", href: PRODUCTS.culture.href },
  { label: "Learning", href: PRODUCTS.learning.href },
  "solutions",
  { label: "Pricing", href: "/pricing" },
  "resources",
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Open>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const desktopOpen = open !== null && open !== "sheet";
  const close = () => setOpen(null);
  const toggle = (menu: Exclude<Open, null>, button: HTMLButtonElement) => {
    opener.current = button;
    setOpen((now) => (now === menu ? null : menu));
  };

  // The sheet covers the page on phones, so the page behind shouldn't scroll.
  useEffect(() => {
    if (open !== "sheet") return;
    const wide = window.matchMedia("(min-width: 1061px)");
    const closeWhenWide = () => wide.matches && setOpen(null);
    document.documentElement.style.overflow = "hidden";
    wide.addEventListener("change", closeWhenWide);
    return () => {
      document.documentElement.style.overflow = "";
      wide.removeEventListener("change", closeWhenWide);
    };
  }, [open]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    close();
    opener.current?.focus();
  };
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    // Tabbing out closes the menu. A click on empty space gives no new focus, so leave that alone.
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };
  const closeOnLink = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("a")) close();
  };

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className={styles.header} onKeyDown={onKeyDown} onBlur={onBlur} onClick={closeOnLink}>
      {desktopOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          className={styles.dim}
          onClick={close}
        />
      )}
      <div className={`${styles.bar} ${open ? styles.open : ""}`}>
        <Link href="/" aria-label="CentaHR home" className={styles.logo}>
          <Logo />
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          {ORDER.map((item) =>
            typeof item === "object" ? (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current(item.href)}
                className={`${styles.navItem} ${desktopOpen ? styles.quiet : ""}`}
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item}
                type="button"
                aria-expanded={open === item}
                onClick={(event) => toggle(item, event.currentTarget)}
                className={`${styles.navItem} ${desktopOpen && open !== item ? styles.quiet : ""}`}
              >
                {MENU[item].label}
              </button>
            ),
          )}
        </nav>

        <div className={styles.actions}>
          <div className={styles.wideOnly}>
            <a href={LINKS.signIn} className="button button-outline button-small">
              Sign in
            </a>
          </div>
          <a href={LINKS.trial} className="button button-primary button-small">
            {TRIAL_LABEL}
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open === "sheet"}
            onClick={(event) => toggle("sheet", event.currentTarget)}
            className={styles.toggle}
          >
            {open === "sheet" ? (
              <svg aria-hidden width="22" height="22" viewBox="0 0 22 22">
                <path
                  d="M2.5 2.5l17 17M19.5 2.5l-17 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg aria-hidden width="22" height="16" viewBox="0 0 22 16">
                <path
                  d="M1 2h20M1 8h20M1 14h20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {desktopOpen && (
          <div
            key={open}
            role="group"
            aria-label={MENU[open].label}
            tabIndex={-1}
            className={`${styles.drop} ${styles.mega} ${open === "solutions" ? styles.noSide : ""}`}
          >
            <MenuSide menu={open} />
            <MenuCards cards={MENU[open].cards} pathname={pathname} />
            {open === "resources" && (
              <div className={styles.strip}>
                <p>
                  <strong>Rather talk to someone?</strong> We have offices in Croydon and Lagos.
                </p>
                <Link href="/contact" className={styles.more}>
                  Contact us
                </Link>
              </div>
            )}
          </div>
        )}

        {open === "sheet" && (
          <div
            role="group"
            aria-label="Menu"
            tabIndex={-1}
            className={`${styles.drop} ${styles.sheet}`}
          >
            <ul>
              {ORDER.map((item) => (
                <li key={typeof item === "object" ? item.href : item}>
                  {typeof item === "object" ? (
                    <Link
                      href={item.href}
                      aria-current={current(item.href)}
                      className={styles.sheetRow}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <details name="menu">
                      <summary className={styles.sheetRow}>
                        {MENU[item].label}
                        <svg
                          aria-hidden
                          className={styles.chevron}
                          width="11"
                          height="18"
                          viewBox="0 0 11 18"
                        >
                          <path
                            d="M2 2l7 7-7 7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </summary>
                      <MenuCards cards={MENU[item].cards} pathname={pathname} />
                    </details>
                  )}
                </li>
              ))}
            </ul>
            <a href={LINKS.signIn} className={styles.signIn}>
              <User size={20} aria-hidden />
              Sign in
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
