import { useEffect, useState } from "react";

const preferenceKey = "its_google_analytics";

export function GoogleAnalytics({ measurementId }) {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(preferenceKey) === "yes"; }
    catch { return false; }
  });
  const validId = /^G-[A-Z0-9]{4,20}$/.test(measurementId ?? "");
  const blocked = typeof navigator === "undefined" || navigator.globalPrivacyControl || navigator.doNotTrack === "1";
  useEffect(() => {
    if (!import.meta.env.PROD || !validId || !enabled || blocked || document.getElementById("its-google-tag")) return;
    window.dataLayer ??= [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: window.location.origin + window.location.pathname,
    });
    const script = document.createElement("script");
    script.id = "its-google-tag";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.append(script);
  }, [measurementId, validId, enabled, blocked]);

  if (!validId || blocked || !import.meta.env.PROD) return null;
  const toggle = () => {
    const next = !enabled;
    try { localStorage.setItem(preferenceKey, next ? "yes" : "no"); }
    catch { /* Keep the preference for this page if storage is unavailable. */ }
    window["ga-disable-" + measurementId] = !next;
    setEnabled(next);
  };
  return <div className="wrap" style={{ paddingBlock: 12 }}>
    <button type="button" className="btn ghost small" onClick={toggle}>
      {enabled ? "Turn off Google Analytics" : "Allow Google Analytics"}
    </button>
  </div>;
}
