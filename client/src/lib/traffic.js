import { auth } from "./api";

function trafficSource() {
  const medium = new URLSearchParams(window.location.search).get("utm_medium")?.toLowerCase();
  if (medium === "email") return "Email";
  if (["cpc", "ppc", "paid", "paid_social", "display"].includes(medium)) return "Paid campaign";
  if (medium === "social") return "Social";
  if (medium === "organic") return "Search";
  if (!document.referrer) return "Direct or untracked";
  const host = new URL(document.referrer).hostname.replace(/^www\./, "");
  const is = (...domains) => domains.some(domain => host === domain || host.endsWith("." + domain));
  if (is("integrativetechsolutions.io", "integrative-tech-solutions-site.onrender.com") || host === location.hostname) return null;
  if (is("chatgpt.com", "perplexity.ai", "claude.ai", "gemini.google.com", "copilot.microsoft.com")) return "AI assistant";
  if (is("google.com", "google.co.in", "bing.com", "duckduckgo.com", "search.yahoo.com", "brave.com")) return "Search";
  if (is("facebook.com", "instagram.com", "linkedin.com", "x.com", "twitter.com", "reddit.com", "youtube.com", "tiktok.com")) return "Social";
  return "Referral";
}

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
    const sourceKey = "its_visit_source";
    const source = trafficSource() ?? sessionStorage.getItem(sourceKey) ?? "Direct or untracked";
    sessionStorage.setItem(sourceKey, source);
    fetch((import.meta.env.VITE_API_URL || "") + "/api/traffic/view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session, page: location.pathname.replace(/\/+$/, "") || "/", source }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Tracking is optional and must not interrupt the site.
  }
}
