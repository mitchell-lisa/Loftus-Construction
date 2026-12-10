import { theme } from "./theme";
// Preview until go-live. On launch set NEXT_PUBLIC_LIVE=1 and NEXT_PUBLIC_SITE_URL=https://www.loftusconstruction.com
// in the production project: that turns on indexing and drops the preview line in the footer.
export const live = process.env.NEXT_PUBLIC_LIVE === "1";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${theme.host}`).replace(/\/$/, "");
