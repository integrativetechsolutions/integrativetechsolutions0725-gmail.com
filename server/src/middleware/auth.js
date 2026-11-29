import jwt from "jsonwebtoken";
import { config } from "../config.js";

export function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Sign in to continue." });
  try {
    req.admin = jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"], issuer: "its-admin" });
    if (req.admin.role !== "admin" || req.admin.email !== config.adminEmail) return res.sendStatus(403);
    next();
  } catch {
    res.status(401).json({ error: "Your session has expired. Sign in again." });
  }
}
