import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { NodePackageImporter } from 'sass-embedded'; // ensure sass-embedded i

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/setupTests.ts"],
    exclude: ["build/", "node_modules/"],
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        importers: [new NodePackageImporter()],
      },
    },
  },
});