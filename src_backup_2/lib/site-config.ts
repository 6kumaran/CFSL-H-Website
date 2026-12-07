// Single source of truth for facts that must stay identical on every page.
// Update LAST_REVIEWED whenever content is reviewed or changed (GIGW: homepage
// must display the last updated/reviewed date).
export const siteConfig = {
  name: "Central Forensic Science Laboratory, Hyderabad",
  shortName: "CFSL Hyderabad",
  // Set NEXT_PUBLIC_SITE_URL in the deployment environment (use the gov.in domain once allotted).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cfsl-hyderabad-website.vercel.app",
  email: "director.cfsl-hyd@gov.in",
  phone: "+91-04-2703 8429",
  lastReviewed: "07-12-2026", // DD-MM-YYYY
  nationalPortal: "https://www.india.gov.in/",
} as const;
