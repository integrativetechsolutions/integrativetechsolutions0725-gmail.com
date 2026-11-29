import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function Home({ projects }) {
  return (
    <>
      <Hero />
      <Marquee items={TECH} dur={130} />
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <Reveal><h2>Our flagship projects</h2></Reveal>
            <Reveal delay={.1}><p>Health, neuroscience and agriculture — listen to the signal, then build something useful around it.</p></Reveal>
          </div>
          {projects == null ? <div className="empty">Loading projects…</div> :
            projects.length === 0 ? <div className="empty">No projects are published yet. Add one from the admin page.</div> :
              <div className="pcards">{projects.filter(p => p.featured !== false).slice(0, 6).map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}</div>}
          {projects && projects.length > 0 && <div style={{ marginTop: 30 }}><a href="#/projects" className="btn ghost small">View all projects <Arrow /></a></div>}
        </div>
      </section>
      <LiveLab projects={projects} />
      <section className="block" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head">
            <Reveal><h2>Our core services</h2></Reveal>
            <Reveal delay={.1}><p>Software and technology services backed by the same team that builds our own products.</p></Reveal>
          </div>
          <Services />
        </div>
      </section>
      <section className="block" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head"><Reveal><h2>How a project runs</h2></Reveal><Reveal delay={.1}><p>Four stages, with a working demo at the end of each one.</p></Reveal></div>
          <Process />
        </div>
      </section>
      <LabBand />
      <Industries />
      <ServiceCatalogue />
      <Marquee items={ALL_SERVICES.slice(0, 40)} big dur={360} />
      <Marquee items={ALL_SERVICES.slice(40)} rev dur={260} dot="#ffb547" />
      <CTA />
    </>
  );
}

