// One place for the details the Terms, Privacy Policy and Support pages
// use (name, email and website come from lib/brand.ts). Change these (e.g. after forming an LLC, or with a new domain) and
// every page updates. When the Terms or Privacy Policy change in a way
// people should re-accept, bump TERMS_VERSION here AND in the mobile app
// (src/lib/legal.ts) — the app asks everyone on an older version to agree
// again.

import { BRAND } from "@/lib/brand";

export const LEGAL = {
  appName: BRAND.appName,
  // Who runs the service: the LLC's exact legal name (lib/brand.ts).
  operatorName: BRAND.companyName,
  operatorDescription: `${BRAND.companyName}, a Pennsylvania limited liability company`,
  supportEmail: BRAND.supportEmail,
  governingState: "Pennsylvania",
  siteUrl: BRAND.siteUrl,
  minimumAge: 18,
  // 2026-12-10: Cattabiani Industries LLC named as the operator; new support email.
  termsVersion: "2026-12-10",
  lastUpdated: "December 10, 2026",
} as const;

export const SUPPORT_MAILTO = `mailto:${LEGAL.supportEmail}`;
