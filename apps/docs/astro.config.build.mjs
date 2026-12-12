import node from "@astrojs/node";
import { defineConfig } from "astro/config";
import base from "./astro.config.mjs";

// Adapter used by standalone builds (`bun run build`, CI). Alchemy injects the
// Cloudflare adapter when deploying, so the base config intentionally omits
// one; the Node adapter keeps `astro build`/`astro preview` runnable on its own.
export default defineConfig({
  ...base,
  adapter: node({ mode: "standalone" }),
});
