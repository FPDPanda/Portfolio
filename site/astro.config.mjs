import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jean-jacques-portfolio.web.app",
  build: { inlineStylesheets: "always" },
  integrations: [sitemap()],
});
