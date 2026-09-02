import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
  build: {
    outDir: "dist/server",
    emptyOutDir: true,
    lib: {
      entry: "src/worker.ts",
      formats: ["es"],
      fileName: "index",
    },
  },
});
