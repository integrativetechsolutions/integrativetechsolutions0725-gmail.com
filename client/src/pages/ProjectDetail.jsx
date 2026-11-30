import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function ProjectDetail({ id, projects }) {
  if (projects == null) return <div className="wrap page-top"><div className="empty">Loading…</div></div>;
  const p = projects.find(x => x.id === id || x.slug === id);
  if (!p) return <div className="wrap page-top"><h1>Project not found</h1><a className="btn" href="/projects">Back to projects</a></div>;
  const idx = projects.indexOf(p), next = projects[(idx + 1) % projects.length];
  return (
    <div className="wrap" style={{ paddingTop: 110, "--accent": p.accent }}>
      <a href="/projects" className="back"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg> All projects</a>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease }} style={{ marginTop: 26 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><Status s={p.status} /><span className="status">{p.category}</span>{p.year && <span className="status">{p.year}</span>}</div>
        <h1 style={{ fontFamily: "var(--display)", fontSize: "clamp(48px,9vw,120px)", lineHeight: .92, letterSpacing: "-.045em", margin: "20px 0 16px", fontWeight: 800 }}>{p.title}</h1>
        <p style={{ color: "var(--muted)", fontSize: 21, maxWidth: "50ch", margin: 0 }}>{p.tagline}</p>
      </motion.div>
      <motion.div className="detail-hero" initial={{ opacity: 0, clipPath: "inset(12% 8% 12% 8% round 28px)" }} animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }} transition={{ duration: 1.1, ease, delay: .15 }}>
        <Media p={p} />
      </motion.div>
      <div className="detail-grid">
        <div>
          <Reveal><h2>About the project</h2><p>{p.description}</p></Reveal>
          {p.features?.length > 0 && <Reveal delay={.05}><h2 style={{ marginTop: 40 }}>Key features</h2><ul className="features">{p.features.map((f, i) => <li key={i}>{f}</li>)}</ul></Reveal>}
        </div>
        <Reveal delay={.1}>
          <div className="aside-box">
            {p.stats?.length > 0 && <div className="stats" style={{ borderTop: 0, paddingTop: 0, gridTemplateColumns: "1fr 1fr" }}>{p.stats.map((s, i) => <div key={i}><b style={{ color: p.accent }}>{s.value}</b><span>{s.label}</span></div>)}</div>}
            {p.tech?.length > 0 && <><h3 style={{ fontSize: 15, color: "var(--muted)", margin: "26px 0 12px", fontWeight: 600 }}>Built with</h3><div className="tags">{p.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div></>}
            <a href="/contact" className="btn" style={{ marginTop: 28 }}>Talk to us about {p.title}</a>
          </div>
        </Reveal>
      </div>
      {p.gallery?.length > 0 && (
        <section style={{ paddingBottom: 90 }}>
          <div className="sec-head" style={{ marginBottom: 30 }}>
            <h2 style={{ fontSize: "clamp(30px,4vw,48px)" }}>Live from the project</h2>
            <p>{p.gallery.length} {p.gallery.length === 1 ? "photo or video" : "photos and videos"} from the build. Select one to view it full size.</p>
          </div>
          <Gallery items={p.gallery} />
        </section>
      )}
      {next && next.id !== p.id && (
        <a href={"/project/" + next.id} style={{ display: "block", textDecoration: "none", borderTop: "1px solid var(--line)", padding: "50px 0 110px" }}>
          <span style={{ color: "var(--muted)" }}>Next project</span>
          <div style={{ fontFamily: "var(--display)", fontSize: "clamp(40px,7vw,90px)", letterSpacing: "-.04em", fontWeight: 700, display: "flex", alignItems: "center", gap: 20, color: next.accent }}>{next.title} <Arrow /></div>
        </a>
      )}
    </div>
  );
}

