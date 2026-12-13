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

// /projects → /projects/ locally too (Vercel does this with the redirect in vercel.json).
const slashRedirect = (req, res, next) => {
  if (req.url === "/projects" || req.url?.startsWith("/projects?")) {
    res.writeHead(301, { Location: req.url.replace("/projects", "/projects/") });
    return res.end();
  }
  next();
};
const projectsSlash = {
  name: "projects-trailing-slash",
  configureServer(server) {
    server.middlewares.use(slashRedirect);
  },
  configurePreviewServer(server) {
    server.middlewares.use(slashRedirect);
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), projectsSlash],
  preview: { headers: previewHeaders },
  // Two pages: the home page and /projects/.
  build: {
    rollupOptions: {
      input: {
        main: new URL("./index.html", import.meta.url).pathname,
        projects: new URL("./projects/index.html", import.meta.url).pathname,
      },
    },
  },
});
