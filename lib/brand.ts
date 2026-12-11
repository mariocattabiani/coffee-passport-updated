// The app's name and contact details in ONE place. To rename the website,
// change BRAND here; every page title, header, footer and legal page
// updates. The mobile app has the same values in its brand.json.
// companyName is the legal company that runs Sipp’d (footer, Terms, Privacy).

export const BRAND = {
  appName: "Sipp’d",
  supportEmail: "support@getsippd.com",
  siteUrl: "https://www.getsippd.com",
  companyName: "Cattabiani Industries LLC",
} as const;

export const APP_NAME: string = BRAND.appName;
export const APP_NAME_UPPER = APP_NAME.toUpperCase();
