import { contactEmail } from "../publicContact.js";
import { Router } from "express";
import { Settings, SETTING_KEYS } from "../models/Settings.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const doc = await Settings.findOne({ key: "site" });
  const values = doc?.values || {};
  res.json({ ...values, email: contactEmail(values.email) });
});

router.put("/", requireAdmin, async (req, res) => {
  const values = {};
  for (const k of SETTING_KEYS) values[k] = String(req.body?.[k] ?? "").trim().slice(0, 600);
  if (values.analyticsId && !/^G-[A-Z0-9]{4,20}$/.test(values.analyticsId)) {
    return res.status(400).json({ error: "Enter a Google Analytics measurement ID starting with G-." });
  }
  for (const k of ["mapUrl", "linkedin", "instagram", "youtube", "github"]) {
    if (values[k] && !/^https?:\/\//i.test(values[k])) values[k] = "https://" + values[k];
  }
  const updates = Object.fromEntries(Object.entries(values)
    .filter(([key]) => key !== "analyticsId" || Object.hasOwn(req.body ?? {}, key))
    .map(([key, value]) => ["values." + key, value]));
  const doc = await Settings.findOneAndUpdate({ key: "site" }, { $set: updates }, { new: true, upsert: true });
  res.json(doc.values);
});

export default router;
