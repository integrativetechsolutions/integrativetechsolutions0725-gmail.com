import { useState, useEffect, useRef } from "react";
import { Traffic } from "./Traffic";
import { motion, AnimatePresence } from "framer-motion";
import { ACCENTS, SETTINGS_FIELDS } from "../data";
import { slugify, prepFile, ease } from "../lib/utils";
import { Media } from "../components/visuals";
import { Status } from "../components/ui";
import { api } from "../lib/api";
import { mergeSettingsDraft } from "./settingsDraft";

const EMPTY = { title: "", tagline: "", description: "", category: "", status: "Prototype", accent: ACCENTS.signal, visual: "orbit", year: "", featured: true, featuresText: "", statsText: "", techText: "", mediaUrl: "", mediaType: "", gallery: [] };
const toForm = p => ({ ...EMPTY, ...p, featuresText: (p.features || []).join("\n"), statsText: (p.stats || []).map(s => `${s.label}: ${s.value}`).join("\n"), techText: (p.tech || []).join(", ") });
const fromForm = f => ({
  title: f.title.trim(), tagline: f.tagline.trim(), description: f.description.trim(), category: f.category.trim(), status: f.status, accent: f.accent, visual: f.visual, year: String(f.year || "").trim(), featured: !!f.featured,
  features: f.featuresText.split("\n").map(s => s.trim()).filter(Boolean),
  stats: f.statsText.split("\n").map(s => s.trim()).filter(Boolean).map(s => { const i = s.indexOf(":"); return i > 0 ? { label: s.slice(0, i).trim(), value: s.slice(i + 1).trim() } : { label: "", value: s }; }),
  tech: f.techText.split(",").map(s => s.trim()).filter(Boolean), mediaUrl: f.mediaUrl || "", mediaType: f.mediaType || "",
  gallery: (f.gallery || []).map(({ id, url, type, caption, at }) => ({ id, url, type, caption: caption || "", at: at || "" })),
});

export function GalleryManager({ f, setF, assets, onLive }) {
  const items = f.gallery || [];
  const [busy, setBusy] = useState([]);
  const [msg, setMsg] = useState("");
  const [over, setOver] = useState(false);
  const fileRef = useRef(null), camRef = useRef(null), vidRef = useRef(null);
  const latest = useRef(items); latest.current = items;
  const commit = async (g, note) => { setF(x => ({ ...x, gallery: g })); latest.current = g; await onLive(g, note); };
  const add = async files => {
    if (!assets || !files?.length) return;
    setMsg("");
    for (const file of [...files]) {
      if (!/^(image|video)\//.test(file.type)) { setMsg(file.name + " isn't a photo or video."); continue; }
      setBusy(b => [...b, file.name]);
      try {
        const ready = await prepFile(file);
        const r = await assets.upload(ready);
        await commit([...latest.current, { id: r.id, url: r.url, type: r.type, caption: "", at: new Date().toISOString() }], "Added to the live site");
      } catch (e) { setMsg(`${file.name} couldn't be uploaded. Use a JPG, PNG or WebP photo, or an MP4/WebM video under 50 MB.`); }
      setBusy(b => b.filter(n => n !== file.name));
    }
  };
  const move = (i, d) => { const g = [...items]; [g[i], g[i + d]] = [g[i + d], g[i]]; commit(g, "Order updated"); };
  const remove = i => commit(items.filter((_, k) => k !== i), "Removed from the site");
  const caption = (i, v) => setF(x => ({ ...x, gallery: x.gallery.map((g, k) => k === i ? { ...g, caption: v } : g) }));
  const pick = ref => () => ref.current && ref.current.click();
  const onPick = e => { add(e.target.files); e.target.value = ""; };
    return (
    <div>
      <div className={"dropzone" + (over ? " over" : "")} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
        <span className="note">Drag photos or videos here, or</span>
        <div className="gal-actions">
          <button type="button" className="btn small" onClick={pick(fileRef)}>Upload photos and videos</button>
          <button type="button" className="btn ghost small" onClick={pick(camRef)}>Take a live photo</button>
          <button type="button" className="btn ghost small" onClick={pick(vidRef)}>Record a video</button>
        </div>
        <input ref={fileRef} type="file" multiple accept="image/*,video/mp4,video/webm" hidden onChange={onPick} />
        <input ref={camRef} type="file" accept="image/*" capture="environment" hidden onChange={onPick} />
        <input ref={vidRef} type="file" accept="video/*" capture="environment" hidden onChange={onPick} />
        <p className="note" style={{ margin: "10px 0 0", fontSize: 13 }}>On a phone, "Take a live photo" opens the camera. Photos are resized automatically.</p>
      </div>
      {busy.length > 0 && <div className="uploading"><span className="spin" />Uploading {busy.length} {busy.length === 1 ? "file" : "files"}…</div>}
      {msg && <p className="note err" style={{ marginBottom: 0 }}>{msg}</p>}
      {items.length > 0 && (
        <div className="gal-admin">
          <AnimatePresence initial={false}>
            {items.map((g, i) => (
              <motion.div layout key={g.id} className="gthumb" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .9 }}>
                <div className="gimg">
                  {g.type === "video" ? <video src={g.url} muted playsInline /> : <img src={g.url} alt="" />}
                  {f.mediaUrl === g.url && <span className="cover-tag">Cover</span>}
                </div>
                <input value={g.caption || ""} placeholder="Add a caption" aria-label="Caption" onChange={e => caption(i, e.target.value)} onBlur={() => onLive(latest.current, "Caption saved")} />
                <div className="gtools">
                  <button type="button" aria-label="Move earlier" disabled={i === 0} onClick={() => move(i, -1)}>‹</button>
                  <button type="button" onClick={() => setF(x => ({ ...x, mediaUrl: g.url, mediaType: g.type }))} disabled={f.mediaUrl === g.url}>Cover</button>
                  <button type="button" aria-label="Move later" disabled={i === items.length - 1} onClick={() => move(i, 1)}>›</button>
                  <button type="button" aria-label="Remove" onClick={() => remove(i)}>✕</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export function Editor({ initial, onClose, onSave, assets, busy, onLiveGallery }) {
  const [f, setF] = useState(toForm(initial || {}));
  const galRef = useRef(null);
  useEffect(() => { if (initial?._focus === "gallery" && galRef.current) setTimeout(() => galRef.current.scrollIntoView({ behavior: "smooth", block: "start" }), 350); }, []);
  const onLive = async (g, note) => { if (initial?.id) await onLiveGallery(initial.id, g, note); };
  const [up, setUp] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const upload = async e => {
    const file = e.target.files?.[0]; if (!file || !assets) return;
    setUp("Uploading…");
    try { const r = await assets.upload(await prepFile(file)); setF(x => ({ ...x, mediaUrl: r.url, mediaType: r.type })); setUp("Uploaded."); }
    catch (err) { setUp("Upload failed: " + (err?.message || "try a smaller image or video (max 20 MB).")); }
  };
  const previewP = { ...fromForm(f), title: f.title || "Preview" };
  return (
    <>
      <motion.div className="drawer-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside className="drawer" role="dialog" aria-modal="true" aria-label="Edit project" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 34 }}>
        <header><h3>{initial?.id ? "Edit project" : "New project"}</h3><button className="icon-btn" aria-label="Close" onClick={onClose}>✕</button></header>
        <div className="scroll">
          <div className="preview" style={{ marginBottom: 22 }}><Media p={previewP} /></div>
          <div className="form">
            <label className="f full">Project name<input value={f.title} onChange={set("title")} /></label>
            <label className="f full">One-line summary<input value={f.tagline} onChange={set("tagline")} /></label>
            <label className="f">Category<input value={f.category} onChange={set("category")} placeholder="HealthTech" /></label>
            <label className="f">Year<input value={f.year} onChange={set("year")} /></label>
            <label className="f">Status<select value={f.status} onChange={set("status")}>{["Concept", "Research", "Prototype", "Live"].map(s => <option key={s}>{s}</option>)}</select></label>
            <label className="f">Animated visual<select value={f.visual} onChange={set("visual")}><option value="heart">Heart pulse</option><option value="neuro">Neural network</option><option value="egg">Incubator</option><option value="orbit">Orbit</option></select></label>
            <div className="f full"><span>Accent colour</span><div className="swatches">{Object.entries(ACCENTS).map(([k, c]) => <button type="button" key={k} aria-label={k} className={"swatch" + (f.accent === c ? " on" : "")} style={{ background: c }} onClick={() => setF({ ...f, accent: c })} />)}</div></div>
            <label className="f full">Description<textarea value={f.description} onChange={set("description")} /></label>
            <label className="f full">Key features (one per line)<textarea value={f.featuresText} onChange={set("featuresText")} style={{ minHeight: 110 }} /></label>
            <label className="f full">Highlights (one per line, as Label: Value)<textarea value={f.statsText} onChange={set("statsText")} style={{ minHeight: 100 }} placeholder={"Signals: ECG · HR\nPlatform: Wearable + App"} /></label>
            <label className="f full">Technologies (comma separated)<input value={f.techText} onChange={set("techText")} /></label>
            <div className="f full">
              <span>Cover photo or video (replaces the animated visual)</span>
              <input type="file" accept="image/*,video/mp4,video/webm" onChange={upload} />
              {up && <span className="note">{up}</span>}
              {f.mediaUrl && <button type="button" className="btn ghost small" style={{ width: "max-content" }} onClick={() => setF({ ...f, mediaUrl: "", mediaType: "" })}>Remove media, use animated visual</button>}
            </div>
            <div className="f full" ref={galRef} style={{ scrollMarginTop: 20 }}>
              <span style={{ fontSize: 16, color: "var(--text)" }}>Live photos and videos</span>
              <span className="note" style={{ fontWeight: 500 }}>{initial?.id ? "Each upload goes live on the project page right away." : "Uploads go live when you save this project."}</span>
              <GalleryManager f={f} setF={setF} assets={assets} onLive={onLive} />
            </div>
            <label className="f full" style={{ flexDirection: "row", alignItems: "center", gap: 10 }}><input type="checkbox" checked={f.featured} onChange={set("featured")} style={{ width: 20 }} /> Show on the home page</label>
          </div>
        </div>
        <footer><button className="btn ghost small" onClick={onClose}>Cancel</button><button className="btn small" disabled={busy || !f.title.trim()} onClick={() => onSave(fromForm(f))}>{busy ? "Saving…" : "Save project"}</button></footer>
      </motion.aside>
    </>
  );
}

export function Admin({ projects, site, refresh, onLogout }) {
  const [tab, setTab] = useState("projects");
  const [edit, setEdit] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [confirm, setConfirm] = useState(null);
  const [inq, setInq] = useState(null);
  const [inboxError, setInboxError] = useState("");
  const [siteForm, setSiteForm] = useState(site);
  const editedSettings = useRef(new Set());
  const savingSettings = useRef(false);
  const [settingsState, setSettingsState] = useState({ kind: "idle", message: "" });
  useEffect(() => setSiteForm(current => mergeSettingsDraft(current, site, editedSettings.current)), [site]);
  const changeSetting = (key, value) => {
    editedSettings.current.add(key);
    setSiteForm(current => ({ ...current, [key]: value }));
    setSettingsState({ kind: "dirty", message: "You have unsaved changes." });
  };
  const flash = m => { setToast(m); setTimeout(() => setToast(""), 2400); };
  const uploader = { upload: file => api.upload(file) };

  const loadInbox = async () => {
    setInboxError("");
    try {
      const messages = await api.get("/api/inquiries");
      if (!Array.isArray(messages)) throw new Error("The inbox response was invalid.");
      setInq(messages);
    } catch (error) { setInboxError(error.message || "Unable to load enquiries."); }
  };
  useEffect(() => { if (tab === "inbox") loadInbox(); }, [tab]);

  const list = projects || [];
  const save = async data => {
    setBusy(true);
    try {
      if (edit.id) { await api.put("/api/projects/" + edit.id, data); flash("Project saved"); }
      else { await api.post("/api/projects", data); flash("Project published"); }
      setEdit(null); await refresh();
    } catch (e) { flash("Couldn't save: " + e.message); }
    setBusy(false);
  };
  const move = async (i, dir) => {
    const ids = list.map(p => p.id); const j = i + dir; if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    try { await api.post("/api/projects/reorder", { ids }); await refresh(); } catch (e) { flash("Couldn't reorder"); }
  };
  const liveGallery = async (id, g, note) => {
    try { await api.put("/api/projects/" + id + "/gallery", { gallery: g }); flash(note || "Gallery updated"); refresh(); }
    catch (e) { flash("Saved in the editor — press Save project to publish"); }
  };
  const del = async p => { try { await api.del("/api/projects/" + p.id); flash("Project deleted"); await refresh(); } catch (e) { flash("Couldn't delete"); } setConfirm(null); };
  const saveSite = async event => {
    event.preventDefault();
    if (savingSettings.current || !editedSettings.current.size) return;
    savingSettings.current = true;
    setSettingsState({ kind: "saving", message: "Saving your changes…" });
    const data = Object.fromEntries([...editedSettings.current].map(key => [key, String(siteForm[key] ?? "").trim()]));
    try {
      const saved = await api.put("/api/settings", data);
      if (!saved || typeof saved !== "object" || Object.keys(data).some(key => !Object.hasOwn(saved, key))) {
        throw new Error("The server did not confirm your changes. Please try again.");
      }
      setSiteForm(saved);
      // Keep edited fields protected until the post-save refresh has finished.
      await refresh();
      editedSettings.current.clear();
      setSettingsState({ kind: "ok", message: "Settings saved. Your contact details and social links are updated on the website." });
    } catch (error) {
      setSettingsState({ kind: "error", message: "Couldn't save settings. " + error.message });
    } finally {
      savingSettings.current = false;
    }
  };
  const delInq = async m => { try { await api.del("/api/inquiries/" + m.id); setInq(x => x.filter(y => y.id !== m.id)); flash("Message deleted"); } catch (e) { flash("Couldn't delete message"); } };

  return (
    <div className="wrap" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ fontFamily: "var(--display)", fontSize: "clamp(42px,6vw,76px)", letterSpacing: "-.04em", margin: 0, lineHeight: 1 }}>Admin</motion.h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 10 }}><p className="note" style={{ margin: 0 }}>Changes appear on the live site instantly for every visitor.</p><button className="btn ghost small" onClick={onLogout}>Log out</button></div>
      <div className="admin-tabs" role="tablist">
        {[["projects", "Projects"], ["inbox", "Inbox"], ["traffic", "Visitors"], ["settings", "Site settings"]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={"chip" + (tab === k ? " on" : "")} onClick={() => setTab(k)} style={{ isolation: "isolate" }}>
            {tab === k && <motion.span layoutId="admintab" className="chip-bg" />}<span>{l}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: .3 }}>
          {tab === "projects" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
                <span className="note">{list.length} project{list.length === 1 ? "" : "s"}</span>
                <button className="btn small" onClick={() => setEdit({})}>Add project</button>
              </div>
              {list.length === 0 ? <div className="empty">No projects yet. Add your first one.</div> : (
                <div className="table-wrap"><table className="table">
                  <thead><tr><th>Order</th><th>Project</th><th>Status</th><th>Home page</th><th>Cover</th><th>Live photos</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
                  <tbody>
                    {list.map((p, i) => (
                      <motion.tr layout key={p.id} transition={{ type: "spring", stiffness: 400, damping: 36 }}>
                        <td><button className="icon-btn" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</button> <button className="icon-btn" aria-label="Move down" disabled={i === list.length - 1} onClick={() => move(i, 1)}>↓</button></td>
                        <td><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: p.accent, marginRight: 10 }} /><b>{p.title}</b></td>
                        <td><Status s={p.status} /></td>
                        <td>{p.featured !== false ? "Shown" : "Hidden"}</td>
                        <td>{p.mediaUrl ? (p.mediaType === "video" ? "Video" : "Photo") : "Animated"}</td><td>{(p.gallery || []).length}</td>
                        <td style={{ textAlign: "right" }}><a className="icon-btn" href={"/project/" + p.id} aria-label="View" style={{ textDecoration: "none" }}>↗</a> <button className="icon-btn" aria-label="Upload live photos" title="Upload live photos" onClick={() => setEdit({ ...p, _focus: "gallery" })}>📷</button> <button className="icon-btn" aria-label="Edit" onClick={() => setEdit(p)}>✎</button> <button className="icon-btn" aria-label="Delete" onClick={() => setConfirm(p)}>🗑</button></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table></div>
              )}
            </>
          )}
          {tab === "inbox" && inboxError && <div className="empty" role="alert">{inboxError} <button className="btn ghost small" onClick={loadInbox}>Retry inbox</button></div>}
          {tab === "inbox" && !inboxError && (inq == null ? <div className="empty">Loading messages…</div> : inq.length === 0 ? <div className="empty">No messages yet. Enquiries from the contact page land here.</div> :
            inq.map((m, i) => <motion.div className="inq" key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .03 }}><h4>{m.name} {m.company && <span className="note">· {m.company}</span>}</h4><div className="meta"><a href={"mailto:" + m.email}>{m.email}</a> — {m.service} — {m.createdAt ? new Date(m.createdAt).toLocaleString() : ""}</div><p>{m.message}</p><button className="btn ghost small" style={{ marginTop: 14 }} onClick={() => delInq(m)}>Delete</button></motion.div>))}
          {tab === "traffic" && <Traffic />}
          {tab === "settings" && (
            <form className="form" style={{ maxWidth: 760 }} onSubmit={saveSite}>
              {SETTINGS_FIELDS.map(([k, l, ph, full, area]) => (
                <label key={k} className={"f" + (full ? " full" : "")}>{l}
                  {area ? <textarea disabled={settingsState.kind === "saving"} value={siteForm[k] || ""} placeholder={ph} onChange={e => changeSetting(k, e.target.value)} style={{ minHeight: 90 }} />
                    : <input disabled={settingsState.kind === "saving"} type={k === "email" ? "email" : "text"} value={siteForm[k] || ""} placeholder={ph} onChange={e => changeSetting(k, e.target.value)} />}
                </label>
              ))}
              <div className="full">
                <p className="note">Contact email controls the public website, not your admin sign-in. Paste the full LinkedIn page or profile link to show it in the website footer.</p>
                <button className="btn" type="submit" disabled={settingsState.kind === "saving" || !editedSettings.current.size}>{settingsState.kind === "saving" ? "Saving…" : "Save settings"}</button>
                {settingsState.message && <p className={"note " + (settingsState.kind === "error" ? "err" : settingsState.kind === "ok" ? "ok" : "")} role={settingsState.kind === "error" ? "alert" : "status"}>{settingsState.message}</p>}
              </div>
            </form>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>{edit && <Editor initial={edit} onClose={() => setEdit(null)} onSave={save} assets={uploader} busy={busy} onLiveGallery={liveGallery} />}</AnimatePresence>
      <AnimatePresence>
        {confirm && (<>
          <motion.div className="drawer-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConfirm(null)} />
          <motion.div role="alertdialog" aria-modal="true" initial={{ opacity: 0, scale: .9, x: "-50%", y: "-50%" }} animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }} exit={{ opacity: 0, scale: .9, x: "-50%", y: "-50%" }} style={{ position: "fixed", left: "50%", top: "50%", zIndex: 85, background: "var(--bg2)", border: "1px solid var(--line)", borderRadius: 22, padding: 28, width: "min(420px,90vw)" }}>
            <h3 style={{ marginTop: 0, fontFamily: "var(--display)" }}>Delete {confirm.title}?</h3>
            <p className="note">It will be removed from the website for everyone. This can't be undone.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}><button className="btn ghost small" onClick={() => setConfirm(null)}>Keep it</button><button className="btn danger small" onClick={() => del(confirm)}>Delete project</button></div>
          </motion.div>
        </>)}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 20, x: "-50%" }} role="status">{toast}</motion.div>}</AnimatePresence>
    </div>
  );
}

