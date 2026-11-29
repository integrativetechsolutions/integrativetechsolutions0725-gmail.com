import { Router } from "express";
import { Project } from "../models/Project.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();
const str = (v, max = 400) => String(v ?? "").trim().slice(0, max);
const slugify = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "project";
const cleanGallery = g => (Array.isArray(g) ? g : []).slice(0, 200).map(x => ({
  id: str(x.id, 200), url: str(x.url, 500), type: x.type === "video" ? "video" : "image", caption: str(x.caption, 200), at: str(x.at, 40),
})).filter(x => x.url);

// Only these fields can be written from the admin panel.
function pick(body) {
  return {
    title: str(body.title, 120),
    tagline: str(body.tagline, 240),
    description: str(body.description, 5000),
    category: str(body.category, 80),
    status: ["Concept", "Research", "Prototype", "Live"].includes(body.status) ? body.status : "Prototype",
    accent: /^#[0-9a-f]{6}$/i.test(body.accent || "") ? body.accent : "#5ce1e6",
    visual: ["heart", "neuro", "egg", "orbit"].includes(body.visual) ? body.visual : "orbit",
    year: str(body.year, 10),
    featured: body.featured !== false,
    features: (Array.isArray(body.features) ? body.features : []).map(s => str(s, 200)).filter(Boolean).slice(0, 30),
    stats: (Array.isArray(body.stats) ? body.stats : []).map(s => ({ label: str(s.label, 60), value: str(s.value, 80) })).filter(s => s.value).slice(0, 12),
    tech: (Array.isArray(body.tech) ? body.tech : []).map(s => str(s, 40)).filter(Boolean).slice(0, 30),
    mediaUrl: str(body.mediaUrl, 500),
    mediaType: ["image", "video"].includes(body.mediaType) ? body.mediaType : "",
    gallery: cleanGallery(body.gallery),
  };
}

router.get("/", async (_req, res) => {
  const list = await Project.find().sort({ order: 1, createdAt: 1 });
  res.json(list);
});

router.get("/:slug", async (req, res) => {
  const p = await Project.findOne({ slug: req.params.slug });
  if (!p) return res.status(404).json({ error: "Project not found." });
  res.json(p);
});

router.post("/", requireAdmin, async (req, res) => {
  const data = pick(req.body || {});
  if (!data.title) return res.status(400).json({ error: "Add a project name." });
  let slug = slugify(data.title);
  if (await Project.exists({ slug })) slug += "-" + Date.now().toString(36).slice(-4);
  const last = await Project.findOne().sort({ order: -1 });
  const p = await Project.create({ ...data, slug, order: (last?.order || 0) + 1 });
  res.status(201).json(p);
});

router.post("/reorder", requireAdmin, async (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.map(String) : [];
  await Project.bulkWrite(ids.map((slug, i) => ({ updateOne: { filter: { slug }, update: { $set: { order: i + 1 } } } })));
  res.json({ ok: true });
});

router.put("/:slug", requireAdmin, async (req, res) => {
  const data = pick(req.body || {});
  if (!data.title) return res.status(400).json({ error: "Add a project name." });
  const p = await Project.findOneAndUpdate({ slug: req.params.slug }, { $set: data }, { new: true });
  if (!p) return res.status(404).json({ error: "Project not found." });
  res.json(p);
});

router.put("/:slug/gallery", requireAdmin, async (req, res) => {
  const p = await Project.findOneAndUpdate({ slug: req.params.slug }, { $set: { gallery: cleanGallery(req.body?.gallery) } }, { new: true });
  if (!p) return res.status(404).json({ error: "Project not found." });
  res.json(p);
});

router.delete("/:slug", requireAdmin, async (req, res) => {
  await Project.deleteOne({ slug: req.params.slug });
  res.json({ ok: true });
});

export default router;
