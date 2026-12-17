import { defineConfig } from "vite";

export default defineConfig({
  // Pin all generated CSS, JS and public-asset URLs to the GitHub Pages project path.
  // This also works if a visitor opens the URL without its final slash.
  base: "/portfolio-michelange/",
  publicDir: "public",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0
  }
});
