import node from "@astrojs/node";
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import cloudflare from "@astrojs/cloudflare";
// https://astro.build/config
export default defineConfig(({ command }) => ({
  output: "server",
  // The Cloudflare adapter is injected by Alchemy at deploy time; the Node
  // adapter keeps standalone `astro build`/`astro preview` working locally.
  // Astro's dev server does not need an adapter, and Alchemy rejects a
  // user-declared adapter because it supplies its own Cloudflare adapter.
  adapter: command === "dev" ? node({ mode: "standalone" }) : cloudflare(),
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  markdown: {
    processor: satteri(),
  },
  integrations: [],
  devToolbar: { enabled: false },
}));
