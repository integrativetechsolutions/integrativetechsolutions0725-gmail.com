import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function AboutPage({ site }) {
  const name = site.name || "Integrative Tech Solutions";
  const facts = [["Founded", site.founded], ["Office", site.address], ["Working hours", site.hours], ["Email", site.email], ["Phone", site.phone]].filter(f => f[1]);
  return (
    <>
      <PageTop title="About us" text={`${name} is a technology company that researches, designs and builds — devices, software, AI and 3D-printed hardware — for health, agriculture and growing businesses.`} />
      <section className="block" style={{ paddingTop: 30 }}>
        <div className="wrap about-grid">
          <Reveal>
            <h2 style={{ fontFamily: "var(--display)", fontSize: "clamp(30px,4vw,46px)", letterSpacing: "-.03em", margin: "0 0 20px", lineHeight: 1.05 }}>Who we are</h2>
            <p>We started as a small research team with a simple belief: the best technology begins by measuring the real world. That's how Heart Sync, Neuro Sync and our Smart Egg Incubator were born — each one began as a question about a real signal.</p>
            <p>Today the same team builds software, apps, AI systems, IoT devices and 3D-printed parts for clients. Because we design hardware, write code and print prototypes in-house, ideas move from sketch to working product quickly.</p>
          </Reveal>
          <Reveal delay={.1}>
            <div className="aside-box">
              {facts.length ? <div className="facts">{facts.map(([k, v]) => <div key={k}><small>{k}</small><span>{v}</span></div>)}</div>
                : <div className="facts"><div><small>Focus</small><span>R&amp;D, software, IoT, AI and 3D printing</span></div><div><small>Industries</small><span>Healthcare, agriculture, education and business</span></div></div>}
              <a href="#/contact" className="btn" style={{ marginTop: 26 }}>Get in touch</a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap mv">
          <Reveal><div><h3>Our mission</h3><p>To build reliable, affordable technology that solves real problems — in hospitals, on farms and inside growing businesses.</p></div></Reveal>
          <Reveal delay={.08}><div><h3>Our vision</h3><p>To be the research-driven partner people trust to turn an idea into a working product, from first prototype to everyday use.</p></div></Reveal>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec-head"><Reveal><h2>Why clients choose us</h2></Reveal><Reveal delay={.1}><p>What working with our team is actually like.</p></Reveal></div>
          <div className="why">
            {[["Hardware, software and AI under one roof", "One team handles the device, the app, the cloud and the data — no hand-offs between vendors."], ["See it working before you commit", "Every stage ends with a demo you can try, so there are no surprises at launch."], ["In-house 3D printing", "Enclosures and parts are designed and printed by us, which keeps hardware iterations fast and affordable."], ["Clear, honest updates", "Regular progress reports and a direct line to the people building your project."], ["Built to be maintained", "Clean code, documentation and support plans after launch."], ["Research mindset", "We test ideas with real data from our own lab projects before recommending them to you."]].map(([b, t], i) => (
              <Reveal key={b} delay={(i % 3) * .06} y={20}><div><b>{b}</b><span>{t}</span></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

