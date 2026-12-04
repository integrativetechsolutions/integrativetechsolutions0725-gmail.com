import { CONTACT_EMAIL } from "../../server/src/publicContact.js";
import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const origin = "https://integrativetechsolutions.io";
const brand = "Integrative Tech Solutions";
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const { SERVICE_GROUPS } = await vite.ssrLoadModule("/src/data.js");
  const { PROJECTS } = await vite.ssrLoadModule("/../server/src/seedData.js");
  const { slugify } = await vite.ssrLoadModule("/src/lib/utils.js");
  const pages = [
    ["/", "Software AI IoT and Product Engineering", "An R&D and engineering studio turning ambitious ideas into reliable digital, biological and hardware tools, from lab prototypes to working products."],
    ["/projects", "Engineering Projects", "Explore Heart Sync, Neuro Sync and the Smart Egg Incubator from Integrative Tech Solutions."],
    ["/services", "Technology and Engineering Services", "Explore software development, AI, IoT, 3D printing, cloud and engineering services for your project."],
    ["/about", "About Our Engineering Team", "Meet Integrative Tech Solutions, a research and engineering company building devices, software and prototypes."],
    ["/lab", "Research and Development Lab", "Explore biosignal research, connected devices and agricultural technology projects."],
    ["/contact", "Contact Our Team", "Discuss your software, AI, IoT or product engineering project with Integrative Tech Solutions."],
    ...SERVICE_GROUPS.map(g => ["/services/" + slugify(g.name), g.name + " Services", g.blurb]),
    ...PROJECTS.map(p => ["/project/" + p.slug, p.title, p.tagline]),
    ["/admin", "Team Sign In", "Sign in to manage projects and customer enquiries."],
  ];
  const template = await fs.readFile("dist/index.html", "utf8");
  // New projects created in the admin load from the API; don't index an empty shell.
  await fs.writeFile("dist/project-shell.html", template.replace("</head>", '<meta name="robots" content="noindex"/></head>'));
  for (const [route, title, description] of pages) {
    const url = origin + route;
    const schema = { "@context": "https://schema.org", "@type": "Organization", name: brand, url: origin,
      logo: origin + "/logo.png", email: CONTACT_EMAIL, telephone: "+919252172052" };
    const meta = '<link rel="canonical" href="' + url + '"/>' +
      '<meta name="robots" content="' + (route === "/admin" ? "noindex,nofollow" : "index,follow,max-image-preview:large") + '"/>' +
      '<meta property="og:type" content="website"/><meta property="og:site_name" content="' + brand + '"/>' +
      '<meta property="og:title" content="' + escape(title + " | " + brand) + '"/><meta property="og:description" content="' + escape(description) + '"/>' +
      '<meta property="og:url" content="' + url + '"/><meta property="og:image" content="' + origin + '/logo.png"/>' +
      '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll("<", "\\u003c") + '</script>';
    // Animation start states must also be readable before JavaScript runs.
    const markup = renderToString(React.createElement(App, { initialPath: route }))
      .replaceAll("opacity:0", "opacity:1").replace(/transform:[^;"]+/g, "transform:none");
    const html = template.replace(/<title>.*?<\/title>/, '<title>' + escape(title + " | " + brand) + '</title>')
      .replace(/<meta name="description"[^>]+>/, '<meta name="description" content="' + escape(description) + '"/>')
      .replace('</head>', meta + '</head>').replace('<div id="root"></div>', '<div id="root">' + markup + '</div>');
    const output = path.join("dist", route, "index.html");
    await fs.mkdir(path.dirname(output), { recursive: true });
    await fs.writeFile(output, html);
  }
  const urls = pages.filter(([route]) => route !== "/admin").map(([route]) => '<url><loc>' + origin + route + '</loc></url>').join("");
  await fs.writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>');
  await fs.writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: " + origin + "/sitemap.xml\n");
  await fs.writeFile("dist/404.html", '<!doctype html><html lang="en"><title>Page not found</title><meta name="robots" content="noindex"><h1>Page not found</h1><a href="/">Return to Integrative Tech Solutions</a></html>');
  console.log("Rendered " + pages.length + " pages with metadata and sitemap.");
} finally {
  await vite.close();
}
