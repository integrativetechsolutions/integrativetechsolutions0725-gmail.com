import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  company: String,
  service: String,
  message: { type: String, required: true },
}, { timestamps: true });

inquirySchema.set("toJSON", {
  transform: (_doc, ret) => { ret.id = String(ret._id); delete ret._id; delete ret.__v; return ret; },
});

export const Inquiry = mongoose.model("Inquiry", inquirySchema);
