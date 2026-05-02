import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_DIR = path.join(__dirname, "..", "db");

export async function readJsonArray(filename) {
  const filePath = path.join(DB_DIR, filename);
  const raw = await fs.readFile(filePath, "utf8");
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) {
    throw new Error(`Expected JSON array in ${filename}`);
  }
  return data;
}

export async function writeJsonArray(filename, data) {
  const filePath = path.join(DB_DIR, filename);
  const raw = JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, raw, "utf8");
}
