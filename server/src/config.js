import "dotenv/config";

const required = ["MONGODB_URI", "ADMIN_EMAIL", "ADMIN_PASSWORD", "JWT_SECRET"];
const missing = required.filter(k => !process.env[k]);
if (missing.length) {
  console.error(`Missing environment variables: ${missing.join(", ")}. Copy server/.env.example to server/.env and fill it in.`);
  process.exit(1);
}

if (process.env.JWT_SECRET.length < 32 || process.env.JWT_SECRET === "replace-with-a-long-random-string") {
  throw new Error("Set JWT_SECRET to a unique random secret of at least 32 characters.");
}
if (process.env.ADMIN_PASSWORD.length < 12 || Buffer.byteLength(process.env.ADMIN_PASSWORD) > 72 ||
    process.env.ADMIN_PASSWORD === "change-this-to-a-long-password") {
  throw new Error("Set a unique ADMIN_PASSWORD of at least 12 characters and at most 72 bytes.");
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI,
  adminEmail: process.env.ADMIN_EMAIL.trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD,
  jwtSecret: process.env.JWT_SECRET,
  publicUrl: (process.env.PUBLIC_URL || "").replace(/\/$/, ""),
  clientOrigin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",").map(s => s.trim()) : null,
};
