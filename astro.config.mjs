// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

//Sitemap Update

// https://astro.build/config
export default defineConfig({
  site: "https://voltara-8z2.pages.dev",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
