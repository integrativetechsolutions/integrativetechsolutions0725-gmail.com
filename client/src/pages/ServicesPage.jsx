import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "../components/visuals";
import { Arrow, Logo, Icon, Reveal, Status, Marquee, CTA, PageTop, WhatsApp } from "../components/ui";
import { Hero, ProjectCard, Gallery, LiveLab, FAQ, ServiceCatalogue, Industries, Services, Process, LabBand } from "../components/sections";

export function ServicesPage({ area }) {
  return (
    <>
      <PageTop title="Services" text="Technology and software services for startups, labs, hospitals, farms and growing businesses." />
      <div className="wrap" style={{ paddingBottom: 20 }}><Services /></div>
      <ServiceCatalogue area={area} />
      <Marquee items={TECH} dur={130} />
      <section className="block"><div className="wrap"><div className="sec-head"><h2>How a project runs</h2><p>Four stages, with a working demo at the end of each one.</p></div><Process /></div></section>
      <Industries />
      <FAQ />
      <CTA />
    </>
  );
}

