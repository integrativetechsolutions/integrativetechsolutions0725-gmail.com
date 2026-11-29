import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function LabPage({ projects }) {
  return (
    <>
      <PageTop title="R&D lab" text="Where our products begin. We explore biosignals, embedded sensing and applied AI — and publish what we learn into real products." />
      <LabBand />
      <section className="block"><div className="wrap">
        <div className="sec-head"><h2>Research areas</h2><p>Each area feeds one or more of our projects.</p></div>
        <div className="grid-projects">
          {[["Cardiac signals", "ECG capture, rhythm analysis and wearable sensing.", "heart", ACCENTS.heart], ["Brain–computer interfaces", "EEG acquisition, denoising and state classification.", "neuro", ACCENTS.neuro], ["Precision agriculture", "Climate control, automation and remote monitoring for farms.", "egg", ACCENTS.egg]].map(([t, d, k, c], i) => (
            <Reveal key={t} delay={i * .08}><div className="tile"><div className="tile-media"><Visual kind={k} color={c} /></div><div className="tile-body"><h3>{t}</h3><p>{d}</p></div></div></Reveal>
          ))}
        </div>
      </div></section>
      <CTA />
    </>
  );
}

