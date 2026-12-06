// One place for the details the Terms, Privacy Policy and Support pages
// use (name, email and website come from lib/brand.ts). Change these (e.g. after forming an LLC, or with a new domain) and
// every page updates. When the Terms or Privacy Policy change in a way
// people should re-accept, bump TERMS_VERSION here AND in the mobile app
// (src/lib/legal.ts) — the app asks everyone on an older version to agree
// again.

import { BRAND } from "@/lib/brand";

export const LEGAL = {
  appName: BRAND.appName,
  // Who runs the service. Replace with the LLC's exact legal name once formed,
  // e.g. "Coffee Passport LLC, a Pennsylvania limited liability company".
  operatorName: BRAND.appName,
  supportEmail: BRAND.supportEmail,
  governingState: "Pennsylvania",
  siteUrl: BRAND.siteUrl,
  minimumAge: 18,
  termsVersion: "2026-11-26",
  lastUpdated: "November 26, 2026",
} as const;

export const SUPPORT_MAILTO = `mailto:${LEGAL.supportEmail}`;
