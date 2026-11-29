// Adds the starter projects and default settings. Safe to run more than once:
// existing projects with the same slug are left untouched.
import mongoose from "mongoose";
import { config } from "./config.js";
import { Project } from "./models/Project.js";
import { Settings } from "./models/Settings.js";
import { PROJECTS } from "./seedData.js";

await mongoose.connect(config.mongoUri);
let added = 0;
for (const p of PROJECTS) {
  const exists = await Project.exists({ slug: p.slug });
  if (!exists) { await Project.create(p); added++; }
}
await Settings.updateOne({ key: "site" }, { $setOnInsert: { values: { name: "Integrative Tech Solutions" } } }, { upsert: true });
console.log(`Seed complete: ${added} project(s) added, ${PROJECTS.length - added} already existed.`);
await mongoose.disconnect();
