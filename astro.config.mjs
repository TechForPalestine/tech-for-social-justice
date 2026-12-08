// @ts-check
import { defineConfig } from "astro/config";

// Public address of the site, used for canonical and link-preview (og:image) URLs.
// Change this when the custom domain goes live, or override with SITE_URL at build time.
const DEFAULT_SITE = "https://tech-for-social-justice.t4p.workers.dev";

export default defineConfig({
  site: process.env.SITE_URL || DEFAULT_SITE,
  output: "static",
  build: { inlineStylesheets: "auto" },
});
