import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "./visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "./ui";

export function Hero() {
  const [mode, setMode] = useState(0);
  const lines = ["Innovating", "problem-solving", "products & processes."];
  const m = MODES[mode];
  return (
    <section className="hero">
      <HeroTrace onMode={setMode} />
      <div className="wrap hero-content">
        <p className="hero-brand">Integrative Tech Solutions</p>
        <h1 aria-label={lines.join(" ")}>
          {lines.map((l, i) => (
            <span className="line" key={i} aria-hidden="true">
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: .15 + i * .12 }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7, duration: .8, ease }}>
          With virtuoso skillsets and insightful engineering, we fuse diverse experience, expertise and frontier technologies to create imaginative answers across a wide array of fields.
        </motion.p>
        <p className="hero-intro">We are an R&amp;D and engineering studio turning ambitious ideas into reliable digital, biological and hardware tools. From conceptual designs to lab prototypes, we collaborate with clients to understand their needs and bring their visions to life.</p>
        <motion.div className="hero-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .85, duration: .8, ease }}>
          <a href="/projects" className="btn">Explore Our Work <Arrow /></a>
          <a href="/contact" className="btn ghost">Start a Conversation</a>
        </motion.div>
        <motion.div className="readout" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
          <span>Live signal from</span>
          <AnimatePresence mode="wait">
            <motion.span key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35 }}>
              <span className="dot" style={{ color: m.color, background: m.color }} /><strong>{m.label}</strong> — {m.sub}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function ProjectCard({ p, i }) {
  return (
    <motion.a href={"/project/" + p.id} className="pcard" style={{ "--accent": p.accent }}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .7, ease, delay: (i % 3) * .1 }} whileHover={{ y: -6 }}>
      <div className="pcard-media"><Media p={p} />{p.gallery?.length > 0 && <span className="pbadge"><i />{p.gallery.length} live {p.gallery.length === 1 ? "photo" : "photos"}</span>}</div>
      <div className="pcard-body">
        <div className="meta-row"><Status s={p.status} /><span className="status">{p.category}</span></div>
        <h3>{p.title}</h3>
        <p>{p.tagline}</p>
        {p.stats?.length > 0 && <div className="mini">{p.stats.slice(0, 2).map((s, k) => <span key={k}>{s.label}: <b>{s.value}</b></span>)}</div>}
        <span className="more">View project <Arrow /></span>
      </div>
    </motion.a>
  );
}

export function Gallery({ items }) {
  const [open, setOpen] = useState(-1);
  const n = items.length;
  useEffect(() => {
    if (open < 0) return;
    const k = e => { if (e.key === "Escape") setOpen(-1); if (e.key === "ArrowRight") setOpen(i => (i + 1) % n); if (e.key === "ArrowLeft") setOpen(i => (i - 1 + n) % n); };
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, n]);
  const cur = items[open];
  return (
    <>
      <div className="gal">
        {items.map((g, i) => (
          <motion.button key={g.id} className="gal-item" onClick={() => setOpen(i)} aria-label={"Open " + (g.caption || "photo " + (i + 1))}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, ease, delay: (i % 3) * .07 }}>
            {g.type === "video" ? <><video src={g.url} muted loop playsInline autoPlay /><span className="play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg></span></> : <img src={g.url} alt={g.caption || ""} loading="lazy" />}
            {(g.caption || g.at) && <span className="cap">{g.caption}{g.at && <span style={{ display: "block", fontWeight: 500, fontSize: 12, color: "var(--muted)" }}>{timeAgo(g.at)}</span>}</span>}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(-1)}>
            <button className="lb-btn lb-close" style={{ transform: "none" }} aria-label="Close" onClick={() => setOpen(-1)}>✕</button>
            {n > 1 && <button className="lb-btn" style={{ left: 16 }} aria-label="Previous" onClick={e => { e.stopPropagation(); setOpen((open - 1 + n) % n); }}>‹</button>}
            {n > 1 && <button className="lb-btn" style={{ right: 16 }} aria-label="Next" onClick={e => { e.stopPropagation(); setOpen((open + 1) % n); }}>›</button>}
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} className="frame" onClick={e => e.stopPropagation()} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .3, ease }}>
                {cur.type === "video" ? <video src={cur.url} controls autoPlay playsInline /> : <img src={cur.url} alt={cur.caption || ""} />}
              </motion.div>
            </AnimatePresence>
            <p className="lb-cap">{cur.caption}{cur.caption && cur.at ? " — " : ""}{timeAgo(cur.at)} <span style={{ color: "var(--dim)" }}>({open + 1} of {n})</span></p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function LiveLab({ projects }) {
  const latest = (projects || []).flatMap(p => (p.gallery || []).map(g => ({ ...g, p }))).sort((a, b) => (b.at || "").localeCompare(a.at || "")).slice(0, 8);
  if (!latest.length) return null;
  return (
    <section className="block" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="sec-head">
          <Reveal><h2>Live from our lab</h2></Reveal>
          <Reveal delay={.1}><p>The latest photos and videos of our projects as they are being built and tested.</p></Reveal>
        </div>
        <div className="live-row">
          {latest.map((g, i) => (
            <motion.a key={g.id} href={"/project/" + g.p.id} className="live-tile" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, ease, delay: (i % 4) * .07 }}>
              {g.type === "video" ? <video src={g.url} muted loop playsInline autoPlay /> : <img src={g.url} alt={g.caption || g.p.title} loading="lazy" />}
              <span className="pbadge" style={{ left: 12, right: "auto" }}><i />{timeAgo(g.at)}</span>
              <span className="lt-info"><b>{g.caption || g.p.title}</b><span style={{ color: g.p.accent }}>{g.p.title}</span></span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="block" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="sec-head"><Reveal><h2>Common questions</h2></Reveal><Reveal delay={.1}><p>Straight answers to what clients ask us most. Anything else, just ask.</p></Reveal></div>
        <div className="faq">
          {FAQS.map(([q, a], i) => (
            <div className="svc-row" key={q}>
              <button className="svc-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <h3>{q}</h3>
                <motion.span className="svc-plus" animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: .3 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .4, ease }} style={{ overflow: "hidden" }}><p className="faq-a">{a}</p></motion.div>}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceCatalogue({ area }) {
  const startIdx = Math.max(0, SERVICE_GROUPS.findIndex(g => slugify(g.name) === area));
  const [cat, setCat] = useState(startIdx);
  const secRef = useRef(null);
  useEffect(() => { setCat(startIdx); if (area && secRef.current) { const t = setTimeout(() => secRef.current && secRef.current.scrollIntoView({ behavior: "smooth", block: "start" }), 500); return () => clearTimeout(t); } }, [area]);
  const g = SERVICE_GROUPS[cat];
  return (
    <section className="block" id="all-services" ref={secRef} style={{ scrollMarginTop: 40 }}>
      <div className="wrap">
        <div className="sec-head">
          <Reveal><h2>Everything we do, all under one roof</h2></Reveal>
          <Reveal delay={.1}><p>{ALL_SERVICES.length} services across {SERVICE_GROUPS.length} areas. Choose an area to see what's included — if you don't see it, ask us anyway.</p></Reveal>
        </div>
        <div className="cat-layout">
          <nav className="cat-nav" aria-label="Service areas">
            <LayoutGroup id="cats">
              {SERVICE_GROUPS.map((x, i) => (
                <button key={x.name} className={"cat-btn" + (i === cat ? " on" : "")} onClick={() => setCat(i)} aria-pressed={i === cat}>
                  {i === cat && <motion.span layoutId="catbg" className="bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="cat-ico" style={{ background: rgba(x.color, .14), color: x.color }}><Icon d={ICONS[x.icon]} /></span>
                  {x.name}<span className="count">{x.items.length}</span>
                </button>
              ))}
            </LayoutGroup>
          </nav>
          <AnimatePresence mode="wait">
            <motion.div key={cat} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3, ease }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span className="cat-ico" style={{ width: 46, height: 46, borderRadius: 14, background: rgba(g.color, .14), color: g.color }}><Icon d={ICONS[g.icon]} size={22} /></span>
                <div><h3 className="cat-title">{g.name}</h3></div>
              </div>
              <p className="note" style={{ margin: "6px 0 0", fontSize: 16 }}>{g.blurb}</p>
              <div className="svc-grid">
                {g.items.map(([n, d], i) => (
                  <motion.div className="svc-item" key={n} style={{ "--c": g.color }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .035, duration: .4, ease }}>
                    <span className="bar" /><h4>{n}</h4><p>{d}</p>
                  </motion.div>
                ))}
              </div>
              <a href="/contact" className="btn ghost small" style={{ marginTop: 24 }}>Get a quote for {g.name} <Arrow /></a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="block" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <div className="wrap">
        <div className="sec-head"><Reveal><h2>Industries We Serve</h2></Reveal><Reveal delay={.1}><p>Data and intelligent systems connect our work across healthcare, agriculture, education, manufacturing, FinTech, logistics, retail, real estate, hospitality and public sector initiatives.</p></Reveal></div>
        <div className="industries">
          {INDUSTRIES.map(([n, c], i) => (
            <motion.span className="ind" key={n} initial={{ opacity: 0, scale: .9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .04, duration: .4, ease }} whileHover={{ y: -3, borderColor: c }}>
              <i style={{ background: c, boxShadow: `0 0 10px ${c}` }} />{n}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services({ compact }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="svc">
      {SERVICES.map((s, i) => (
        <div className="svc-row" key={i}>
          <button className="svc-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <h3>{s.t}</h3>
            <motion.span className="svc-plus" animate={{ rotate: open === i ? 45 : 0, background: open === i ? "#e9edf7" : "rgba(0,0,0,0)", color: open === i ? "#05070d" : "#e9edf7" }} transition={{ duration: .3 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .45, ease }} style={{ overflow: "hidden" }}>
                <div className="svc-detail"><p style={{ margin: 0, fontSize: 18 }}>{s.d}</p><ul>{s.i.map(x => <li key={x}>{x}</li>)}</ul></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div className="steps" ref={ref}>
      <div className="steps-line" /><motion.div className="steps-fill" style={{ scaleX: sx }} />
      {STEPS.map((s, i) => (
        <Reveal key={i} delay={i * .08} y={20} className="step">
          <span className="num">Step {i + 1}</span><h3>{s.t}</h3><p>{s.d}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function LabBand() {
  return (
    <section className="block lab">
      <div className="wrap lab-grid">
        <div>
          <Reveal><h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(36px,5vw,64px)", lineHeight: 1, letterSpacing: "-.035em", margin: 0 }}>Our Philosophy: Research First, Product Second</h2></Reveal>
          <Reveal delay={.1}><p style={{ color: "var(--muted)", maxWidth: "50ch", marginTop: 22 }}>Our lab operates at the intersection of biology, electronics and code. Every capability we offer to clients has been tested on our own internal inventions first.</p></Reveal>
          <div className="principles">
            {[["Measure Reality First", "We ground every build in real-world sensor data and empirical testing before making assumptions."], ["Prototype in the Open", "We work in rapid, transparent sprints with tangible demos at every milestone."], ["Engineer for Longevity", "We build secure, maintainable systems designed to perform long after launch day."]].map(([b, s], i) => (
              <Reveal key={b} delay={.1 + i * .08} y={16}><div><b>{b}</b><span>{s}</span></div></Reveal>
            ))}
          </div>
        </div>
        <Reveal><div className="lab-vis"><Visual kind="neuro" color={ACCENTS.signal} labels={false} /></div></Reveal>
      </div>
    </section>
  );
}

