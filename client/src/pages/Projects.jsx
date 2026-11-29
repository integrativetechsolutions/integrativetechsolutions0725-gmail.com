import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function ProjectsPage({ projects }) {
  const [f, setF] = useState("All");
  const statuses = ["All", ...Array.from(new Set((projects || []).map(p => p.status)))];
  const list = (projects || []).filter(p => f === "All" || p.status === f);
  return (
    <>
      <PageTop title="Projects" text="Products and research from our lab. Each one started as a question about a real-world signal." />
      <div className="wrap" style={{ paddingBottom: 120 }}>
        <div className="filters" role="group" aria-label="Filter by status">
          {statuses.map(s => (
            <button key={s} className={"chip" + (f === s ? " on" : "")} onClick={() => setF(s)} aria-pressed={f === s} style={{ isolation: "isolate" }}>
              {f === s && <motion.span layoutId="chipbg" className="chip-bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}<span>{s}</span>
            </button>
          ))}
        </div>
        {projects == null ? <div className="empty">Loading projects…</div> : list.length === 0 ? <div className="empty">No projects match this filter.</div> :
          <motion.div layout className="grid-projects">
            <AnimatePresence mode="popLayout">
              {list.map(p => (
                <motion.a layout key={p.id} href={"#/project/" + p.id} className="tile" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .45, ease }} whileHover={{ y: -6 }}>
                  <div className="tile-media"><Media p={p} /></div>
                  <div className="tile-body"><Status s={p.status} /><h3>{p.title}</h3><p>{p.tagline}</p></div>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>}
      </div>
    </>
  );
}

