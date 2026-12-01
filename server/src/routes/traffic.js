import { createHash } from "node:crypto";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import { config } from "../config.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const dayMs = 86_400_000;
const indiaOffsetMs = 330 * 60_000;
const visitSchema = new mongoose.Schema({
  _id: String,
  day: { type: String, index: true },
  views: Number,
  expiresAt: { type: Date, expires: 0 },
}, { versionKey: false });
const Visit = mongoose.model("TrafficVisit", visitSchema);

// Bound public writes even when the hosting proxy shares a source IP.
const limiter = rateLimit({ windowMs: 60_000, limit: 600, keyGenerator: () => "traffic" });
const dayAt = (time) => new Date(time + indiaOffsetMs).toISOString().slice(0, 10);

router.post("/view", (req, res, next) => {
  const origin = req.get("Origin");
  if (config.clientOrigin && !config.clientOrigin.includes(origin)) return res.sendStatus(403);
  if (req.get("Sec-GPC") === "1" || req.get("DNT") === "1") return res.sendStatus(204);
  next();
}, limiter, async (req, res) => {
  const { session } = req.body ?? {};
  if (typeof session !== "string" || !/^[a-f0-9]{32}$/.test(session)) return res.sendStatus(400);
  const now = Date.now();
  const day = dayAt(now);
  const id = createHash("sha256").update(day + session).digest("hex");
  const update = { $inc: { views: 1 }, $setOnInsert: { day, expiresAt: new Date(now + 31 * dayMs) } };
  try {
    await Visit.updateOne({ _id: id }, update, { upsert: true });
  } catch (error) {
    if (error.code !== 11000) throw error;
    await Visit.updateOne({ _id: id }, { $inc: { views: 1 } });
  }
  res.sendStatus(204);
});

router.get("/", requireAdmin, async (_req, res) => {
  const now = Date.now();
  const days = Array.from({ length: 30 }, (_, i) => dayAt(now - i * dayMs));
  const recorded = await Visit.aggregate([
    { $match: { day: { $gte: days.at(-1), $lte: days[0] } } },
    { $group: { _id: "$day", visits: { $sum: 1 }, views: { $sum: "$views" } } },
  ]);
  const recordsByDay = new Map(recorded.map(({ _id, visits, views }) => [_id, { visits, views }]));
  res.json({ days: days.map(day => ({ day, ...(recordsByDay.get(day) ?? { visits: 0, views: 0 }) })) });
});

export default router;
