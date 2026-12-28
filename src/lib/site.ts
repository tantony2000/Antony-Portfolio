import { profile } from "@/data/profile";
import type { Metadata } from "next";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (domain ? "https://" + domain : "http://localhost:3000"),
);
export const canDeliver =
  process.env.PORTFOLIO_STATIC !== "1" &&
  !!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM && process.env.CONTACT_TO);

export const pageMeta = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IE",
    url: path,
    siteName: profile.name,
    images: [
      {
        url: "/images/social.png",
        width: 1200,
        height: 630,
        alt: profile.name + " · Software & AI Engineer",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/social.png"] },
});
