import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Inquiry } from "../models/Inquiry.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const limiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false, message: { error: "You've sent several messages already. Try again in a few minutes." } });
const str = (v, max) => String(v ?? "").trim().slice(0, max);

router.post("/", limiter, async (req, res) => {
  const b = req.body || {};
  const data = { name: str(b.name, 100), email: str(b.email, 160), company: str(b.company, 120), service: str(b.service, 120), message: str(b.message, 5000) };
  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message) {
    return res.status(400).json({ error: "Add your name, a valid email and a message to send." });
  }
  await Inquiry.create(data);
  res.status(201).json({ ok: true });
});

router.get("/", requireAdmin, async (_req, res) => {
  res.json(await Inquiry.find().sort({ createdAt: -1 }).limit(500));
});

router.delete("/:id", requireAdmin, async (req, res) => {
  await Inquiry.findByIdAndDelete(req.params.id).catch(() => null);
  res.json({ ok: true });
});

export default router;
