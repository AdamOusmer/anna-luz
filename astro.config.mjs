import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://anna-luz.adam-ousmer.dev",
  output: "static",
  compressHTML: true,
  devToolbar: { enabled: false },
  server: { host: "127.0.0.1", port: 5184 },
});
