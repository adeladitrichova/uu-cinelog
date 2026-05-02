import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import movieRoutes from "./routes/movieRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, service: "CineLog" });
});

app.use("/movie", movieRoutes);
app.use("/review", reviewRoutes);

const publicDir = path.join(__dirname, "public");
const indexHtml = path.join(publicDir, "index.html");

app.get("/", (_req, res) => {
  res.sendFile(indexHtml);
});

app.use(express.static(publicDir));

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`CineLog API listening on http://localhost:${PORT}`);
  console.log(`Test UI: http://localhost:${PORT}/`);
});
