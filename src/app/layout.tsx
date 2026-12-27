import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageMotion } from "@/components/motion/page-motion";
import { MotionProvider } from "@/components/motion/provider";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LinkScroll } from "@/components/site/link-scroll";
import { SignupSource } from "@/components/site/signup-source";
import { DESCRIPTION, SITE_URL } from "@/lib/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HR and payroll software in Nigeria | CentaHR",
    template: "%s | CentaHR",
  },
  description: DESCRIPTION,
  openGraph: { url: "./", siteName: "CentaHR", type: "website", locale: "en_NG" },
  // Lets Google show a large picture beside a result.
  robots: { "max-image-preview": "large" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold"
        >
          Skip to the page
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <LinkScroll />
        <SignupSource />
        <PageMotion />
      </body>
    </html>
  );
}
