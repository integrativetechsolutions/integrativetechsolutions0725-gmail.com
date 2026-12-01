import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import fs from "fs";
import path from "path";
import { config } from "./config.js";
import { Settings } from "./models/Settings.js";
import { UPLOAD_DIR, CLIENT_DIST } from "./paths.js";
import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";
import settingsRoutes from "./routes/settings.js";
import inquiryRoutes from "./routes/inquiries.js";
import uploadRoutes from "./routes/upload.js";
import trafficRoutes from "./routes/traffic.js";

const app = express();
app.set("trust proxy", process.env.TRUST_PROXY || false);
app.use(helmet({ contentSecurityPolicy: { directives: {
  scriptSrc: ["'self'"], imgSrc: ["'self'", "https:", "data:", "blob:"],
  mediaSrc: ["'self'", "https:", "blob:"], frameAncestors: ["'none'"],
  upgradeInsecureRequests: process.env.NODE_ENV === "production" ? [] : null,
} } }));
if (config.clientOrigin) app.use(cors({ origin: config.clientOrigin }));
app.use(express.json({ limit: "1mb" }));

// Uploaded photos and videos
app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "30d", immutable: true,
  setHeaders: res => res.set("Cross-Origin-Resource-Policy", "cross-origin"),
}), (_req, res) => res.sendStatus(404));

// API
app.get("/api/health", (_req, res) => {
  const ok = mongoose.connection.readyState === 1;
  res.status(ok ? 200 : 503).json({ ok });
});
app.use("/api", (_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/traffic", trafficRoutes);
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found." }));

// The built React site (client/dist), when present
if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST, { maxAge: "1h" }));
  app.use((req, res, next) => (req.method === "GET" ? res.sendFile(path.join(CLIENT_DIST, "index.html")) : next()));
}

// Errors (Express 5 passes errors from async routes here automatically)
app.use((err, _req, res, _next) => {
  if (err.type === "entity.too.large") return res.status(413).json({ error: "Request body is too large." });
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON." });
  console.error("Request failed:", err.name);
  res.status(500).json({ error: "Something went wrong on the server. Try again." });
});

mongoose.connect(config.mongoUri)
  .then(async () => {
    await Settings.updateOne({ key: "site", "values.name": /^innovative tech solutions$/i },
      { $set: { "values.name": "Integrative Tech Solutions" } });
    app.listen(config.port, () => console.log(`Server running on http://localhost:${config.port}`));
  })
  .catch(err => {
    console.error("Database startup failed:", err.name);
    process.exit(1);
  });
