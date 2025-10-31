// vite.config.js
// Vite config file — we use the React plugin for fast refresh and JSX support.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
