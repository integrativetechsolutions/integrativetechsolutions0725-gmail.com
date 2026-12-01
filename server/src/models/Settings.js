import mongoose from "mongoose";

// One document holds every editable site setting (company name, contact details, social links).
export const SETTING_KEYS = ["name", "about", "email", "phone", "whatsapp", "hours", "founded", "mapUrl", "address", "linkedin", "instagram", "youtube", "github", "analyticsId"];

const settingsSchema = new mongoose.Schema({
  key: { type: String, default: "site", unique: true },
  values: { type: Object, default: {} },
}, { timestamps: true, minimize: false });

export const Settings = mongoose.model("Settings", settingsSchema);
