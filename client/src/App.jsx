import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from "framer-motion";
import { api, auth } from "./lib/api";
import { CONTACT_EMAIL, contactEmail } from "../../server/src/publicContact";
import { PROJECTS } from "../../server/src/seedData";
import { Nav, Footer, WhatsApp } from "./components/ui";
import { Home } from "./pages/Home";
import { ProjectsPage } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { ServicesPage } from "./pages/ServicesPage";
import { LabPage } from "./pages/Lab";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";
import { Admin } from "./admin/Admin";
import { Login } from "./admin/Login";
import { GoogleAnalytics } from "./components/GoogleAnalytics";

// Retain old shared hash links while publishing crawlable page paths.
function useRoute(initialPath) {
  const get = () => (initialPath ?? (typeof window === "undefined" ? "/" : window.location.pathname)).replace(/^\/+|\/+$/g, "").split("/");
  const [r, setR] = useState(get);
  useEffect(() => {
    const f = () => {
      if (/^#\/[a-z0-9/-]*$/i.test(window.location.hash)) window.location.replace(window.location.hash.slice(1));
      else setR(get());
    };
    f();
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return r;
}

const starterProjects = PROJECTS.map(project => ({ ...project, id: project.slug, featured: true }));
const defaultAnalyticsId = import.meta.env.VITE_GA_MEASUREMENT_ID || "";

export default function App({ initialPath }) {
  const route = useRoute(initialPath);
  const [projects, setProjects] = useState(null);
  const [site, setSite] = useState({ email: CONTACT_EMAIL, phone: "+91 92521 72052", analyticsId: defaultAnalyticsId });
  const [token, setToken] = useState(auth.get());

  const refresh = useCallback(async () => {
    await Promise.allSettled([
      api.get("/api/projects").then(p => { if (Array.isArray(p)) setProjects(p); }),
      api.get("/api/settings").then(s => { if (s && typeof s === "object") setSite({ ...s, email: contactEmail(s.email), phone: s.phone || "+91 92521 72052", analyticsId: s.analyticsId ?? defaultAnalyticsId }); }),
    ]);
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener("focus", refresh);
    window.addEventListener("online", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("online", refresh);
    };
  }, [refresh]);
  useEffect(() => {
    const out = () => setToken(null);
    window.addEventListener("its-logout", out);
    if (token) api.get("/api/auth/me").catch(() => {});
    return () => window.removeEventListener("its-logout", out);
  }, []);

  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const logout = () => { auth.set(null); setToken(null); };

  let page;
  const publicProjects = projects?.length ? projects : starterProjects;
  switch (route[0]) {
    case "projects": page = <ProjectsPage projects={publicProjects} />; break;
    case "project": page = <ProjectDetail id={route[1]} projects={publicProjects} />; break;
    case "services": page = <ServicesPage area={route[1]} />; break;
    case "lab": page = <LabPage projects={publicProjects} />; break;
    case "about": page = <AboutPage site={site} />; break;
    case "contact": page = <ContactPage site={site} />; break;
    case "admin": page = token
      ? <Admin projects={projects} site={site} refresh={refresh} onLogout={logout} />
      : <Login onLogin={t => { auth.set(t); setToken(t); }} />; break;
    default: page = <Home projects={publicProjects} />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: prog }} />
      <Nav route={route} canEdit={!!token} site={site} />
      <AnimatePresence mode="wait">
        <motion.main key={route.join("/")} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .35 }}>{page}</motion.main>
      </AnimatePresence>
      <Footer site={site} canEdit={!!token} />
      {!token && route[0] !== "admin" && <GoogleAnalytics measurementId={site.analyticsId} />}
      <WhatsApp site={site} />
    </MotionConfig>
  );
}
