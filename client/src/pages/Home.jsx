import { PROJECTS } from "../../../server/src/seedData";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

// Homepage editorial summaries preserve live project media and detail-page links.
const flagshipSummaries = Object.fromEntries(PROJECTS.map(p => [p.slug, { tagline: p.tagline, stats: p.stats }]));
export function Home({ projects }) {
  return (
    <>
      <Hero />
      <Marquee items={TECH} dur={130} />
      <section className="block">
        <div className="wrap">
          <div className="sec-head">
            <Reveal><h2>From Raw Signals to Real-World Impact</h2></Reveal>
            <Reveal delay={.1}><p>Our work begins with listening — capturing subtle biological and environmental data and translating it into clarity and control.</p></Reveal>
          </div>
          {projects == null ? <div className="empty">Loading projects…</div> :
            projects.length === 0 ? <div className="empty">No projects are published yet. Add one from the admin page.</div> :
              <div className="pcards">{projects.filter(p => p.featured !== false).slice(0, 6).map((p, i) => <ProjectCard key={p.id} p={{ ...p, ...flagshipSummaries[p.slug || p.id] }} i={i} />)}</div>}
          {projects && projects.length > 0 && <div style={{ marginTop: 30 }}><a href="/projects" className="btn ghost small">View all projects <Arrow /></a></div>}
        </div>
      </section>
      <LiveLab projects={projects} />
      <LabBand />
      <section className="block" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head">
            <Reveal><h2>End-to-End Capabilities Under One Roof</h2></Reveal>
            <Reveal delay={.1}><p>Whether you are building a connected medical device from scratch or modernizing enterprise workflows, our multidisciplinary team covers the entire product lifecycle.</p></Reveal>
          </div>
          <Services />
          <p className="note">Looking for a specialized capability, from hospital management software to robotics? <a href="/services">Explore our full catalog of {ALL_SERVICES.length} technical services</a> or <a href="/contact">ask our team directly</a>.</p>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head"><Reveal><h2>How We Bring Ideas to Life</h2></Reveal><Reveal delay={.1}><p>Four clear stages, anchored by a working demonstration at the end of every phase.</p></Reveal></div>
          <Process />
        </div>
      </section>
      <Industries />
      <ServiceCatalogue />
      <Marquee items={ALL_SERVICES.slice(0, 40)} big dur={360} />
      <Marquee items={ALL_SERVICES.slice(40)} rev dur={260} dot="#ffb547" />
      <CTA />
    </>
  );
}

