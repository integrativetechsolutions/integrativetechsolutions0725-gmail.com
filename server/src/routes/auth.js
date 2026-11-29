import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import { config } from "../config.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const passwordHash = bcrypt.hashSync(config.adminPassword, 10);
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: "Too many sign-in attempts. Try again in 15 minutes." } });

router.post("/login", loginLimiter, async (req, res) => {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const matches = await bcrypt.compare(password, passwordHash);
  const ok = email === config.adminEmail && matches && Buffer.byteLength(password) <= 72;
  if (!ok) return res.status(401).json({ error: "Email or password is incorrect." });
  const token = jwt.sign({ email, role: "admin" }, config.jwtSecret, { expiresIn: "2h", algorithm: "HS256", issuer: "its-admin" });
  res.json({ token });
});

router.get("/me", requireAdmin, (req, res) => res.json({ email: req.admin.email }));

export default router;
