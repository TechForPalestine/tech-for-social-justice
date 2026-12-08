// @ts-check
import { defineConfig } from "astro/config";

// Set SITE_URL at build time once the domain is known (used for canonical + OG URLs).
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: "static",
  build: { inlineStylesheets: "auto" },
});
