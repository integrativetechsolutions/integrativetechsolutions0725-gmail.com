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
  for (const k of SETTING_KEYS) {
    if (Object.hasOwn(req.body ?? {}, k)) values[k] = String(req.body[k] ?? "").trim().slice(0, 600);
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return res.status(400).json({ error: "Enter a valid contact email address." });
  }
  if (values.analyticsId && !/^G-[A-Z0-9]{4,20}$/.test(values.analyticsId)) {
    return res.status(400).json({ error: "Enter a Google Analytics measurement ID starting with G-." });
  }
  for (const k of ["mapUrl", "linkedin", "instagram", "youtube", "github"]) {
    if (!values[k]) continue;
    if (!/^[a-z][a-z\d+.-]*:/i.test(values[k])) values[k] = "https://" + values[k];
    try {
      const url = new URL(values[k]);
      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || !url.hostname.includes(".")) throw new Error();
      if (k === "linkedin" && url.hostname !== "linkedin.com" && !url.hostname.endsWith(".linkedin.com")) throw new Error();
      values[k] = url.href;
    } catch {
      return res.status(400).json({ error: k === "linkedin" ? "Paste a LinkedIn page or profile URL, such as https://www.linkedin.com/company/your-company/." : "Enter a valid web address for " + k + "." });
    }
  }
  const updates = Object.fromEntries(Object.entries(values)
    .map(([key, value]) => ["values." + key, value]));
  if (!Object.keys(updates).length) return res.status(400).json({ error: "No settings were provided to save." });
  const doc = await Settings.findOneAndUpdate({ key: "site" }, { $set: updates }, { new: true, upsert: true });
  res.json(doc.values);
});

export default router;
