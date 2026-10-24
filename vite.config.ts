
/*** IMPORT ------------------------------------------- ***/

import adapter from "@sveltejs/adapter-node";
import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/*** EXPORT ------------------------------------------- ***/

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter(),
      alias: {
        "$lib": "src/lib"
      },
      compilerOptions: {
        runes: ({ filename }) => filename.split(/[/\\]/).includes("node_modules") ? undefined : true
      },
      preprocess: [vitePreprocess()]
    })
  ]
});
