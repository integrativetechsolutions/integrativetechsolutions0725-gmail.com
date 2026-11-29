import { Router } from "express";
import { Settings, SETTING_KEYS } from "../models/Settings.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const doc = await Settings.findOne({ key: "site" });
  res.json(doc?.values || {});
});

router.put("/", requireAdmin, async (req, res) => {
  const values = {};
  for (const k of SETTING_KEYS) values[k] = String(req.body?.[k] ?? "").trim().slice(0, 600);
  for (const k of ["mapUrl", "linkedin", "instagram", "youtube", "github"]) {
    if (values[k] && !/^https?:\/\//i.test(values[k])) values[k] = "https://" + values[k];
  }
  const doc = await Settings.findOneAndUpdate({ key: "site" }, { $set: { values } }, { new: true, upsert: true });
  res.json(doc.values);
});

export default router;
