import express from "express";
import { existsSync } from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { fileURLToPath } from "url";
import movieRoutes from "./routes/movieRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT ?? 3000;
const isProd = process.env.NODE_ENV === "production";

const repoRoot = path.join(__dirname, "..");
const publicDir = path.join(__dirname, "public");
const legacyIndexHtml = path.join(publicDir, "index.html");
const frontendRoot = path.join(repoRoot, "frontend");
const frontendDist = path.join(frontendRoot, "dist");
const spaIndexHtml = path.join(frontendDist, "index.html");

async function createViteDevServer() {
  const viteEntry = path.join(frontendRoot, "node_modules/vite/dist/node/index.js");
  if (!existsSync(viteEntry)) {
    throw new Error("Frontend dependencies missing. Run: cd frontend && npm install");
  }

  const { createServer } = await import(pathToFileURL(viteEntry).href);
  return createServer({
    root: frontendRoot,
    configFile: path.join(frontendRoot, "vite.config.js"),
    server: { middlewareMode: true },
    appType: "spa",
  });
}

function mountProductionUi(app) {
  if (!existsSync(spaIndexHtml)) {
    app.get("/", (_req, res) => {
      res.sendFile(legacyIndexHtml);
    });
    app.use(express.static(publicDir));
    return "legacy";
  }

  app.use(express.static(frontendDist));
  app.get("*", (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return next();
    }
    res.sendFile(spaIndexHtml);
  });
  return "dist";
}

async function main() {
  const app = express();

  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({ ok: true, service: "CineLog" });
  });

  app.use("/movie", movieRoutes);
  app.use("/review", reviewRoutes);

  let uiMode = "legacy";

  if (isProd) {
    uiMode = mountProductionUi(app);
  } else {
    const vite = await createViteDevServer();
    app.use(vite.middlewares);
    uiMode = "vite";
  }

  app.use((req, res) => {
    res.status(404).json({ message: "Not found" });
  });

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  });

  app.listen(PORT, () => {
    console.log(`CineLog listening on http://localhost:${PORT}`);
    if (uiMode === "vite") {
      console.log("UI: live from frontend/src (save files → browser updates)");
    } else if (uiMode === "dist") {
      console.log("UI: serving frontend/dist (production build)");
    } else {
      console.log("UI: legacy test page in public/ (run: npm run build:frontend)");
    }
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
