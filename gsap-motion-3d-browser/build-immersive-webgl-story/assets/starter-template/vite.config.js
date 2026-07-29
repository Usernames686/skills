import { defineConfig } from "vite";

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 550,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "three-runtime",
              test: /node_modules[\\/]three[\\/]/,
              priority: 2,
            },
            {
              name: "motion-runtime",
              test: /node_modules[\\/](gsap|lenis)[\\/]/,
              priority: 1,
            },
          ],
        },
      },
    },
  },
});
