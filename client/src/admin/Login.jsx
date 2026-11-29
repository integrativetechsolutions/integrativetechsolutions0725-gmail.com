import { useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import { ease } from "../lib/utils";

export function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setErr(""); setBusy(true);
    try { const r = await api.post("/api/auth/login", { email, password }); onLogin(r.token); }
    catch (e) { setErr(e.message || "Email or password is incorrect."); }
    setBusy(false);
  };
  return (
    <div className="wrap" style={{ minHeight: "80vh", display: "grid", placeItems: "center", paddingTop: 100 }}>
      <motion.form onSubmit={submit} className="aside-box" style={{ width: "min(420px,100%)" }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease }}>
        <h1 style={{ fontFamily: "var(--display)", fontSize: 40, letterSpacing: "-.03em", margin: "0 0 6px" }}>Team login</h1>
        <p className="note" style={{ marginTop: 0 }}>Sign in to manage projects, photos, messages and site settings.</p>
        <div className="form" style={{ gridTemplateColumns: "1fr", marginTop: 20 }}>
          <label className="f">Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required /></label>
          <label className="f">Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required /></label>
          {err && <p className="note err" style={{ margin: 0 }} role="alert">{err}</p>}
          <button className="btn" disabled={busy} style={{ justifyContent: "center" }}>{busy ? "Signing in…" : "Sign in"}</button>
        </div>
      </motion.form>
    </div>
  );
}
