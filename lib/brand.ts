// The app's name and contact details in ONE place. To rename the website,
// change BRAND here; every page title, header, footer and legal page
// updates. The mobile app has the same values in its brand.json.

export const BRAND = {
  appName: "Sipp’d",
  supportEmail: "appcoffeepassport@gmail.com",
  siteUrl: "https://coffeepassport.netlify.app",
} as const;

export const APP_NAME: string = BRAND.appName;
export const APP_NAME_UPPER = APP_NAME.toUpperCase();
