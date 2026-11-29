import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.resolve(here, "..", "uploads");
export const CLIENT_DIST = path.resolve(here, "..", "..", "client", "dist");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
