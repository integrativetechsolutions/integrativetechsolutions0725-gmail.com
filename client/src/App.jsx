import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from "framer-motion";
import { api, auth } from "./lib/api";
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

// Hash routing keeps the site working on any static host without server rewrites.
function useRoute() {
  const get = () => (window.location.hash.replace(/^#\/?/, "") || "").split("/");
  const [r, setR] = useState(get);
  useEffect(() => {
    const f = () => { setR(get()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return r;
}

const starterProjects = PROJECTS.map(project => ({ ...project, id: project.slug, featured: true }));

export default function App() {
  const route = useRoute();
  const [projects, setProjects] = useState(null);
  const [site, setSite] = useState({});
  const [token, setToken] = useState(auth.get());

  const refresh = useCallback(async () => {
    await Promise.allSettled([
      api.get("/api/projects").then(p => { if (Array.isArray(p)) setProjects(p); }),
      api.get("/api/settings").then(s => { if (s && typeof s === "object") setSite(s); }),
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
  useEffect(() => { document.title = (site.name || "Integrative Tech Solutions") + " — R&D, devices and software"; }, [site.name]);

  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const logout = () => { auth.set(null); setToken(null); };

  let page;
  const publicProjects = projects ?? starterProjects;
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
      <WhatsApp site={site} />
    </MotionConfig>
  );
}
