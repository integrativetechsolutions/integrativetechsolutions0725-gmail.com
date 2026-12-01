import { auth } from "./api";

export function recordPageView() {
  if (!import.meta.env.PROD || auth.get()) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  const page = window.location.pathname.split("/").filter(Boolean)[0] ?? "";
  if (!["", "projects", "project", "services", "lab", "about", "contact"].includes(page)) return;
  if (window.location.hash.startsWith("#/")) return;

  try {
    const key = "its_visit";
    let session = sessionStorage.getItem(key);
    if (!/^[a-f0-9]{32}$/.test(session ?? "")) {
      session = crypto.randomUUID().replaceAll("-", "");
      sessionStorage.setItem(key, session);
    }
    fetch((import.meta.env.VITE_API_URL || "") + "/api/traffic/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Tracking is optional and must not interrupt the site.
  }
}
