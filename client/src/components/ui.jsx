import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, LayoutGroup } from "framer-motion";
import { ACCENTS, SERVICES, STEPS, SERVICE_GROUPS, ICONS, TECH, INDUSTRIES, ALL_SERVICES, FAQS, SOCIAL, waLink } from "../data";
import { rgba, slugify, STATUS_COLOR, ease, timeAgo } from "../lib/utils";
import { Visual, Media, HeroTrace, MODES } from "./visuals";

export const Arrow = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Logo = () => (
  <img
    src="/logo.png"
    alt="Integrative Tech Solutions logo"
    width="38"
    height="38"
    style={{ display: "block", objectFit: "contain", borderRadius: 10 }}
  />
);

export const Icon = ({ d, size = 16 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
export const Reveal = ({ children, delay = 0, y = 40, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: .8, ease, delay }}>{children}</motion.div>
);

export function Status({ s }) {
  return <span className="status" style={{ color: STATUS_COLOR[s] || "#8c97b2" }}><i /> <span style={{ color: "var(--text)" }}>{s}</span></span>;
}

export function Marquee({ items, big, rev, dur = 50, dot }) {
  const row = items.map((t, i) => <span key={i}>{t}</span>);
  return (
    <div className={"marquee" + (big ? " big" : "") + (rev ? " rev" : "")} style={{ "--dur": dur + "s", "--dot": dot }} aria-hidden="true">
      <div className="marquee-track">{row}{items.map((t, i) => <span key={"b" + i}>{t}</span>)}</div>
    </div>
  );
}

export function CTA() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <Reveal><h2>Have a Challenge Worth Solving?</h2></Reveal>
        <Reveal delay={.1}><p>Let’s bridge the gap between your vision and a working product.</p><a href="/contact" className="btn">Start a Project <Arrow /></a></Reveal>
      </div>
    </section>
  );
}

export function PageTop({ title, text }) {
  return (
    <div className="page-top wrap">
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease }}>{title}</motion.h1>
      {text && <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease, delay: .12 }}>{text}</motion.p>}
    </div>
  );
}

export function WhatsApp({ site }) {
  if (!site.whatsapp) return null;
  return (
    <motion.a className="wa" href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2, type: "spring", stiffness: 260, damping: 18 }} whileHover={{ scale: 1.08 }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 2.9 2.9 0 00-.9 2.2 5.1 5.1 0 001 2.7 11.7 11.7 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.7-1.2 2.2 2.2 0 00.2-1.2c0-.1-.2-.2-.5-.3z" /></svg>
    </motion.a>
  );
}

export function Nav({ route, canEdit, site }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 30); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const items = [["projects", "Projects"], ["services", "Services"], ["lab", "R&D lab"], ["about", "About"], ["contact", "Contact"]];
  if (canEdit) items.push(["admin", "Admin"]);
  const cur = route[0] === "project" ? "projects" : route[0];
  return (
    <>
      <header className={"nav" + (scrolled ? " scrolled" : "")}>
        <div className="wrap nav-inner">
          <a href="/" className="brand"><Logo /><span>{site.name || "Integrative Tech Solutions"}<small>R&amp;D · devices · software</small></span></a>
          <nav className="links" aria-label="Main">
            <LayoutGroup id="nav">
              {items.map(([k, l]) => (
                <a key={k} href={"/" + k} className={cur === k ? "active" : ""}>
                  {cur === k && <motion.span layoutId="navpill" className="pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  {l}
                </a>
              ))}
            </LayoutGroup>
          </nav>
          <a href="/contact" className="btn small cta">Start a project</a>
          <button className="menu-btn" aria-label="Open menu" onClick={() => setOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="menu-btn mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            {[["", "Home"], ...items].map(([k, l], i) => (
              <motion.a key={k} href={"/" + k} onClick={() => setOpen(false)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .05 * i, ease, duration: .5 }}>{l}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


export function Footer({ site, canEdit }) {
  const name = site.name || "Integrative Tech Solutions";
  const socials = ["linkedin", "instagram", "youtube", "github"].filter(k => site[k]);
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="/" className="brand" style={{ color: "var(--text)", marginBottom: 16 }}><Logo /><span>{name}</span></a>
            <p style={{ margin: "14px 0 0", maxWidth: "36ch" }}>{site.about || "Research, connected devices, software, AI and 3D printing — built by one team, from first prototype to everyday use."}</p>
            {socials.length > 0 && <div className="socials">{socials.map(k => (
              <a key={k} href={site[k]} target="_blank" rel="noopener noreferrer" aria-label={k}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={k === "linkedin" ? "currentColor" : "none"} stroke={k === "linkedin" ? "none" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={SOCIAL[k]} /></svg>
              </a>))}</div>}
          </div>
          <div><h4>Services</h4><ul>{[["Software development", "Software development"], ["Web development", "Web development"], ["Mobile apps", "Mobile apps"], ["IoT and embedded systems", "IoT and embedded"], ["R&D and innovation", "R&D, consulting and training"], ["AI and machine learning", "AI and machine learning"], ["3D printing and design", "3D printing and design"], ["Healthcare technology", "Healthcare technology"]].map(([label, group]) => <li key={label}><a href={"/services/" + slugify(group)}>{label}</a></li>)}</ul></div>
          <div><h4>Company</h4><ul><li><a href="/about">About us</a></li><li><a href="/projects">Projects</a></li><li><a href="/lab">R&amp;D lab</a></li><li><a href="/services">All services</a></li><li><a href="/contact">Contact</a></li><li><a href="/admin">{canEdit ? "Admin" : "Team login"}</a></li></ul></div>
          <div><h4>Contact</h4><ul>
            {site.email && <li><a href={"mailto:" + site.email}>{site.email}</a></li>}
            {site.phone && <li><a href={"tel:" + site.phone.replace(/\s/g, "")}>{site.phone}</a></li>}
            {site.whatsapp && <li><a href={waLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>}
            {site.address && <li style={{ whiteSpace: "pre-line" }}>{site.address}</li>}
            {site.hours && <li>{site.hours}</li>}
            {!site.email && !site.phone && !site.address && <li><a href="/contact">Send us a message</a></li>}
          </ul></div>
        </div>
        <div className="foot-bottom"><span>© {new Date().getFullYear()} {name}. All rights reserved.</span><span>Designed and built in-house.</span></div>
      </div>
    </footer>
  );
}

