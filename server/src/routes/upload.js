import { Router } from "express";
import multer from "multer";
import path from "path";
import crypto from "crypto";
import fs from "node:fs/promises";
import { fileTypeFromFile } from "file-type";
import { requireAdmin } from "../middleware/auth.js";
import { config } from "../config.js";
import { UPLOAD_DIR } from "../paths.js";

const ALLOWED = {
  "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif", "image/avif": ".avif",
  "video/mp4": ".mp4", "video/webm": ".webm", "video/quicktime": ".mov",
};

const staging = path.join(UPLOAD_DIR, ".pending");
await fs.mkdir(staging, { recursive: true });
const storage = multer.diskStorage({
  destination: staging,
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ALLOWED[file.mimetype]}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024, files: 1, fields: 0, parts: 2 },
  fileFilter: (_req, file, cb) => ALLOWED[file.mimetype] ? cb(null, true) : cb(new Error("Use a JPG, PNG, WebP, GIF photo or an MP4, WebM or MOV video.")),
});

const router = Router();

router.post("/", requireAdmin, (req, res, next) => {
  upload.single("file")(req, res, async err => {
    if (err) {
      const msg = err.code === "LIMIT_FILE_SIZE" ? "That file is larger than 50 MB." : "Choose one supported image or video.";
      return res.status(400).json({ error: msg });
    }
    if (!req.file) return res.status(400).json({ error: "Choose a file to upload." });
    try {
      const detected = await fileTypeFromFile(req.file.path).catch(() => null);
      if (detected?.mime !== req.file.mimetype) {
        await fs.unlink(req.file.path);
        return res.status(400).json({ error: "The file content does not match its media type." });
      }
      await fs.rename(req.file.path, path.join(UPLOAD_DIR, req.file.filename));
    } catch (error) {
      await fs.rm(req.file.path, { force: true }).catch(() => {});
      return next(error);
    }
    const type = req.file.mimetype.startsWith("video") ? "video" : "image";
    res.status(201).json({ id: path.basename(req.file.filename), url: `${config.publicUrl}/uploads/${req.file.filename}`, type });
  });
});

export default router;
