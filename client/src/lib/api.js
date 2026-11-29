// Small fetch wrapper for the Express API. The admin token is kept in localStorage.
const BASE = import.meta.env.VITE_API_URL || "";
const TOKEN_KEY = "its_admin_token";

export const auth = {
  get: () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } },
  set: t => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch {} },
};

async function request(method, url, body, isForm) {
  const headers = {};
  const token = auth.get();
  if (token) headers.Authorization = "Bearer " + token;
  if (body && !isForm) headers["Content-Type"] = "application/json";
  const res = await fetch(BASE + url, { method, headers, body: isForm ? body : body ? JSON.stringify(body) : undefined });
  let data = null;
  try { data = await res.json(); } catch {}
  if (res.status === 401 && token) { auth.set(null); window.dispatchEvent(new Event("its-logout")); }
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  get: url => request("GET", url),
  post: (url, body) => request("POST", url, body),
  put: (url, body) => request("PUT", url, body),
  del: url => request("DELETE", url),
  upload: file => { const fd = new FormData(); fd.append("file", file); return request("POST", "/api/upload", fd, true); },
};
