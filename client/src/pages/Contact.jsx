import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SERVICE_GROUPS, waLink } from "../data";
import { ease } from "../lib/utils";
import { Arrow, PageTop } from "../components/ui";
import { FAQ } from "../components/sections";
import { api } from "../lib/api";

export function ContactPage({ site }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: SERVICE_GROUPS[0].items[0][0], message: "" });
  const [state, setState] = useState({ k: "idle", msg: "" });
  const set = k => e => setForm({ ...form, [k]: e.target.value });
  const submit = async e => {
    e.preventDefault();
    if (state.k === "busy") return;
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) { setState({ k: "err", msg: "Add your name, a valid email and a message to send." }); return; }
    setState({ k: "busy", msg: "" });
    try {
      const result = await api.post("/api/inquiries", form);
      if (result?.ok !== true) throw new Error("We could not confirm receipt. Please contact us directly.");
      setState({ k: "ok", msg: "Your enquiry has been received by our team. We'll reply by email." });
      setForm({ name: "", email: "", company: "", service: SERVICE_GROUPS[0].items[0][0], message: "" });
    } catch (err) { setState({ k: "err", msg: (err.message || "We couldn't confirm receipt.") + (site.email ? " Your message is still here. Use Email your enquiry below to contact us directly." : " Your message is still here. Please call us on " + site.phone + ".") }); }
  };
  return (
    <>
      <PageTop title="Let's build it" text="Tell us what you're working on. We usually reply within two working days." />
      <div className="wrap contact-grid">
        <motion.form className="form" onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .8, ease }} noValidate>
          <label className="f">Name<input required maxLength={100} value={form.name} onChange={set("name")} autoComplete="name" /></label>
          <label className="f">Email<input required maxLength={160} type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
          <label className="f">Company<input maxLength={120} value={form.company} onChange={set("company")} autoComplete="organization" /></label>
          <label className="f">Service<select value={form.service} onChange={set("service")}>{SERVICE_GROUPS.map(g => <optgroup key={g.name} label={g.name}>{g.items.map(([n]) => <option key={n}>{n}</option>)}</optgroup>)}<option>Partner on a project</option><option>Something else</option></select></label>
          <label className="f full">Message<textarea required maxLength={5000} value={form.message} onChange={set("message")} /></label>
          <div className="full" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <button className="btn" disabled={state.k === "busy"}>{state.k === "busy" ? "Sending…" : "Send message"} <Arrow /></button>
            <AnimatePresence mode="wait">{state.msg && <motion.span key={state.msg} className={"note " + (state.k === "ok" ? "ok" : "err")} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} role="status">{state.msg}</motion.span>}</AnimatePresence>
            {site.email && <a className="btn ghost" href={"mailto:" + site.email + "?subject=" + encodeURIComponent("Project enquiry — " + form.service) + "&body=" + encodeURIComponent("Name: " + form.name + "\nCompany: " + form.company + "\nEmail: " + form.email + "\n\n" + form.message)}>Email your enquiry</a>}
          </div>
        </motion.form>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
          <div className="aside-box">
            <h3 style={{ marginTop: 0, fontFamily: "var(--display)", fontSize: 24 }}>Reach us directly</h3>
            {site.email && <p><span className="note">Email</span><br /><a href={"mailto:" + site.email}>{site.email}</a></p>}
            {site.phone && <p><span className="note">Phone</span><br /><a href={"tel:" + site.phone.replace(/\s/g, "")}>{site.phone}</a></p>}
            {site.address && <p style={{ whiteSpace: "pre-line" }}><span className="note">Office</span><br />{site.address}</p>}
            {site.whatsapp && <p><span className="note">WhatsApp</span><br /><a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></p>}
            {site.hours && <p><span className="note">Working hours</span><br />{site.hours}</p>}
            {site.mapUrl && <a className="btn ghost small" href={site.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>}
            {!site.email && !site.phone && !site.address && !site.whatsapp && <p className="note">Use the form and our team will get back to you.</p>}
          </div>
        </motion.div>
      </div>
      <FAQ />
    </>
  );
}

