import node from "@astrojs/node";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig(({ command }) => ({
  output: "server",
  // The Cloudflare adapter is injected by Alchemy at deploy time; the Node
  // adapter keeps standalone `astro build`/`astro preview` working locally.
  // Astro's dev server does not need an adapter, and Alchemy rejects a
  // user-declared adapter because it supplies its own Cloudflare adapter.
  adapter: command === "dev" ? undefined : node({ mode: "standalone" }),
  image: {
    layout: "constrained",
    responsiveStyles: true,
  },
  integrations: [],
  devToolbar: { enabled: false },
}));
