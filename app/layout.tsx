import { APP_NAME, BRAND } from '@/lib/brand';
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import localFont from "next/font/local";

import "./globals.css";

// Headings font — chosen in the Design System doc ("Plus Jakarta Sans preferred").
const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
});

// Brand serif — Fraunces, the same face as the Sipp’d wordmark in the app.
// Used for the wordmark and the big homepage headlines.
// Self-hosted (app/fonts, SIL Open Font License) instead of next/font/google:
// Google returns Fraunces file links without a file extension, which makes
// the Google loader crash on a fresh build (Netlify, Dec 6).
const fontBrand = localFont({
  src: "./fonts/fraunces-variable.woff2",
  variable: "--font-brand",
  weight: "100 900",
  display: "swap",
});

// Body font — Inter, per the Design System doc.
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

// Link preview image (iMessage, WhatsApp, Slack, social): the Sipp’d
// wordmark + two iPhones showing the app, 1200x630, made from the same
// screens as the homepage hero. public/images/og-sippd.jpg
// When the app is live, regenerate it with "Download on the App Store".
const SITE_URL = BRAND.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${APP_NAME}: Discover cafés, know what to order, log every cup`,
  description:
    `${APP_NAME} is a social app for coffee and tea people. Discover cafés, see what to order, log every drink, and build a Passport of the places that shaped your taste.`,
  openGraph: {
    title: `${APP_NAME}: Your coffee & tea passport`,
    description: "Find cafés, know what to order, and log every sip with friends.",
    siteName: `${APP_NAME}`,
    type: "website",
    url: SITE_URL,
    images: [
      {
        url: "/images/og-sippd.jpg",
        width: 1200,
        height: 630,
        alt: `The ${APP_NAME} app on two iPhones: a profile and the Discover feed`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME}: Your coffee & tea passport`,
    description: "Find cafés, know what to order, and log every sip with friends.",
    images: ["/images/og-sippd.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontHeading.variable} ${fontBody.variable} ${fontBrand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
