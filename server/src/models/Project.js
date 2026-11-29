import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  id: String, url: String, type: { type: String, enum: ["image", "video"], default: "image" },
  caption: { type: String, default: "" }, at: { type: String, default: "" },
}, { _id: false });

const projectSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  tagline: String,
  description: String,
  category: String,
  status: { type: String, enum: ["Concept", "Research", "Prototype", "Live"], default: "Prototype" },
  accent: { type: String, default: "#5ce1e6" },
  visual: { type: String, enum: ["heart", "neuro", "egg", "orbit"], default: "orbit" },
  year: String,
  featured: { type: Boolean, default: true },
  features: [String],
  stats: [{ label: String, value: String, _id: false }],
  tech: [String],
  mediaUrl: { type: String, default: "" },
  mediaType: { type: String, default: "" },
  gallery: [gallerySchema],
  order: { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.set("toJSON", {
  transform: (_doc, ret) => { ret.id = ret.slug; delete ret._id; delete ret.__v; return ret; },
});

export const Project = mongoose.model("Project", projectSchema);
