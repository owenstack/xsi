import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";

// The Cloudflare adapter is injected by Alchemy at deploy time, and Alchemy
// rejects a config that declares its own adapter. Standalone builds (`bun run
// build`) therefore use `astro.config.build.mjs`, which adds the Node adapter.
// Astro's dev server does not need an adapter.
// https://astro.build/config
export default defineConfig({
  output: "server",
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  markdown: {
    processor: satteri(),
  },
  integrations: [],
  devToolbar: { enabled: false },
});
