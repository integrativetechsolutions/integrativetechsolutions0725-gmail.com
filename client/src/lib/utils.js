export const rgba = (hex, a) => { const h = hex.replace("#", ""); const n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
export const slugify = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || "project";
export const STATUS_COLOR = { Live: "#5ce1e6", Prototype: "#ffb547", Research: "#9b7bff", Concept: "#8c97b2" };
export const ease = [0.22, 1, 0.36, 1];

export async function prepFile(file) {
  if (!file.type.startsWith("image/") || /gif|svg/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const sc = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    if (sc === 1 && file.size < 4e6) return file;
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, "image/jpeg", .86));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch (e) { return file; }
}
export const timeAgo = iso => { if (!iso) return ""; const d = (Date.now() - new Date(iso)) / 1000; if (d < 3600) return Math.max(1, Math.round(d / 60)) + " min ago"; if (d < 86400) return Math.round(d / 3600) + " h ago"; if (d < 86400 * 30) return Math.round(d / 86400) + " days ago"; return new Date(iso).toLocaleDateString(); };
