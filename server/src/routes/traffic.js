import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import geoip from "geoip-country";
import mongoose from "mongoose";
import { SERVICE_GROUPS } from "../../../client/src/data.js";
import { slugify } from "../../../client/src/lib/utils.js";
import { PROJECTS } from "../seedData.js";
import { config } from "../config.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const dayMs = 86_400_000;
const indiaOffsetMs = 330 * 60_000;
const visitSchema = new mongoose.Schema({
  _id: String,
  day: { type: String, index: true },
  views: Number,
  country: String,
  source: String,
  device: String,
  browser: String,
  pages: { type: Map, of: Number, default: undefined },
  lastSeenAt: { type: Date, index: true },
  expiresAt: { type: Date, expires: 0 },
}, { versionKey: false });
const Visit = mongoose.model("TrafficVisit", visitSchema);

// Bound public writes even when the hosting proxy shares a source IP.
const limiter = rateLimit({ windowMs: 60_000, limit: 600, keyGenerator: () => "traffic" });
const dayAt = (time) => new Date(time + indiaOffsetMs).toISOString().slice(0, 10);
const knownPages = new Set([
  "/", "/projects", "/services", "/lab", "/about", "/contact",
  ...SERVICE_GROUPS.map(({ name }) => "/services/" + slugify(name)),
  ...PROJECTS.map(({ slug }) => "/project/" + slug),
]);
const sources = new Set(["Direct or untracked", "Search", "Social", "AI assistant", "Referral", "Email", "Paid campaign"]);

function pageBucket(page) {
  if (typeof page !== "string") return null;
  if (knownPages.has(page)) return page;
  if (/^\/project\/[a-z0-9-]{1,80}$/.test(page)) return "Other project pages";
  return null;
}

function visitorCountry(req) {
  // Render documents that its Cloudflare edge overwrites this header.
  // Outside Render, use Express's configured proxy trust.
  const ip = process.env.RENDER === "true" ? req.get("CF-Connecting-IP") : req.ip;
  return ip && isIP(ip) ? geoip.lookup(ip)?.country : undefined;
}

function deviceAndBrowser(agent) {
  if (!agent) return { device: "Unknown", browser: "Unknown" };
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(agent) ? "Tablet"
    : /Mobi|iPhone|iPod/i.test(agent) ? "Mobile" : "Desktop";
  const browser = /Edg(?:A|iOS)?\//.test(agent) ? "Edge"
    : /(?:OPR|Opera)\//.test(agent) ? "Opera"
    : /SamsungBrowser\//.test(agent) ? "Samsung Internet"
    : /(?:Firefox|FxiOS)\//.test(agent) ? "Firefox"
    : /(?:Chrome|CriOS|Chromium)\//.test(agent) ? "Chrome"
    : /Safari\//.test(agent) ? "Safari" : "Other";
  return { device, browser };
}

function breakdown(field) {
  return [
    { $group: { _id: { $ifNull: ["$" + field, "Unknown"] }, visits: { $sum: 1 }, views: { $sum: "$views" } } },
    { $sort: { visits: -1, _id: 1 } },
  ];
}

router.post("/view", (req, res, next) => {
  const origin = req.get("Origin");
  if (config.clientOrigin && !config.clientOrigin.includes(origin)) return res.sendStatus(403);
  if (req.get("Sec-GPC") === "1" || req.get("DNT") === "1") return res.sendStatus(204);
  next();
}, limiter, async (req, res) => {
  const { session, page, source } = req.body ?? {};
  if (typeof session !== "string" || !/^[a-f0-9]{32}$/.test(session)) return res.sendStatus(400);
  const agent = req.get("User-Agent") ?? "";
  if (/bot|crawler|spider|headlesschrome/i.test(agent)) return res.sendStatus(204);
  const now = Date.now();
  const day = dayAt(now);
  const id = createHash("sha256").update(day + session).digest("hex");
  const bucket = pageBucket(page);
  const counters = { views: 1 };
  if (bucket) counters["pages." + bucket] = 1;
  const activity = { $inc: counters, $max: { lastSeenAt: new Date(now) } };
  const update = {
    ...activity,
    $setOnInsert: {
      day, expiresAt: new Date(now + 31 * dayMs),
      country: visitorCountry(req) ?? "Unknown",
      source: sources.has(source) ? source : "Unknown",
      ...deviceAndBrowser(agent),
    },
  };
  try {
    await Visit.updateOne({ _id: id }, update, { upsert: true });
  } catch (error) {
    if (error.code !== 11000) throw error;
    await Visit.updateOne({ _id: id }, activity);
  }
  res.sendStatus(204);
});

router.get("/", requireAdmin, async (req, res) => {
  const now = Date.now();
  const period = { "1": 1, "7": 7, "30": 30 };
  const length = typeof req.query.days === "string" && Object.hasOwn(period, req.query.days) ? period[req.query.days] : 30;
  const days = Array.from({ length }, (_, i) => dayAt(now - i * dayMs));
  const [report, active] = await Promise.all([Visit.aggregate([
    { $match: { day: { $gte: days.at(-1), $lte: days[0] } } },
    { $facet: {
      daily: [{ $group: { _id: "$day", visits: { $sum: 1 }, views: { $sum: "$views" } } }],
      countries: breakdown("country"),
      sources: breakdown("source"),
      devices: breakdown("device"),
      browsers: breakdown("browser"),
      pages: [
        { $project: { page: { $objectToArray: { $ifNull: ["$pages", {}] } } } },
        { $unwind: "$page" },
        { $group: { _id: "$page.k", views: { $sum: "$page.v" } } },
        { $sort: { views: -1, _id: 1 } },
      ],
    } },
  ]), Visit.countDocuments({ lastSeenAt: { $gte: new Date(now - 5 * 60_000) } })]);
  const { daily, ...details } = report[0];
  const recordsByDay = new Map(daily.map(({ _id, visits, views }) => [_id, { visits, views }]));
  res.json({
    days: days.map(day => ({ day, ...(recordsByDay.get(day) ?? { visits: 0, views: 0 }) })),
    active,
    ...details,
  });
});

export default router;
