// One place for the details the Terms, Privacy Policy and Support pages
// use. Change these (e.g. after forming an LLC, or with a new domain) and
// every page updates. When the Terms or Privacy Policy change in a way
// people should re-accept, bump TERMS_VERSION here AND in the mobile app
// (src/lib/legal.ts) — the app asks everyone on an older version to agree
// again.

export const LEGAL = {
  appName: "Coffee Passport",
  // Who runs the service. Replace with the LLC's exact legal name once formed,
  // e.g. "Coffee Passport LLC, a Pennsylvania limited liability company".
  operatorName: "Coffee Passport",
  supportEmail: "appcoffeepassport@gmail.com",
  governingState: "Pennsylvania",
  siteUrl: "https://coffeepassport.netlify.app",
  minimumAge: 13,
  termsVersion: "2026-11-22",
  lastUpdated: "November 22, 2026",
} as const;

export const SUPPORT_MAILTO = `mailto:${LEGAL.supportEmail}`;
