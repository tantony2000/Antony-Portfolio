import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { Motions } from "@/components/Motion";
import { Brand } from "@/components/Brand";
import { profile } from "@/data/profile";
import { pageMeta, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...pageMeta(
    profile.name + " | Software Engineer & AI Engineer in Ireland",
    "Explore Antony’s backend and full-stack applications, explainable machine learning projects and responsible AI research at TU Dublin.",
    "/",
  ),
  authors: [{ name: profile.name }],
};

export const viewport: Viewport = { themeColor: "#08090c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Browser extensions can add inline styles to the root element before hydration.
    <html
      lang="en-IE"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Motions>
          <Navigation />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <footer className="wrap">
            <Link aria-label="Back to home" href="/#home">
              <Brand />
            </Link>
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <Link className="text-link" href="/#home">
              Back to top
            </Link>
          </footer>
        </Motions>
      </body>
    </html>
  );
}
