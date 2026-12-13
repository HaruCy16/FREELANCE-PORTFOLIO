import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Serve the same security headers as Vercel when running `npm run preview`,
// so a too-strict Content-Security-Policy shows up locally before deploying.
const vercel = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
const previewHeaders = {};
for (const { key, value } of vercel.headers.find((h) => h.source === "/(.*)").headers) {
  if (key === "Strict-Transport-Security") continue; // HTTPS-only, not for localhost
  previewHeaders[key] = value.replace("; upgrade-insecure-requests", ""); // localhost is plain http
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: { headers: previewHeaders },
});
