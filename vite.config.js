/* eslint-env node */
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Adds the Google Search Console verification tag when VITE_GSC_VERIFICATION
// is set in the environment. Without it the page ships no extra tag.
function searchConsole(token) {
  return {
    name: "search-console-verification",
    transformIndexHtml() {
      if (!token) return [];
      return [{ tag: "meta", attrs: { name: "google-site-verification", content: token }, injectTo: "head" }];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), searchConsole(env.VITE_GSC_VERIFICATION)],
    // The prerender bundles its dependencies so CommonJS packages resolve.
    ssr: { noExternal: true },
  };
});
