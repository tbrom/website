import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://tylorbrom.com",
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
});
