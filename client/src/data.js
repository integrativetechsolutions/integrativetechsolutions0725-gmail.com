// Site content: services, FAQs, industries and settings fields.
export const ACCENTS = { heart: "#ff5d73", neuro: "#9b7bff", egg: "#ffb547", signal: "#5ce1e6", lime: "#9be37a", sky: "#5aa9ff" };
export const SERVICES = [
  {
    "t": "Product R&D & Rapid Prototyping",
    "d": "From feasibility studies to functional proof-of-concept builds, we validate the core idea early.",
    "i": [
      "Firmware for ESP32, STM32 and Arduino",
      "PCB design and sensor integration",
      "Feasibility studies and rapid prototyping"
    ]
  },
  {
    "t": "Physical Design & 3D Fabrication",
    "d": "Physical products designed, tested and refined from first CAD model to small-batch manufacturing.",
    "i": [
      "SolidWorks and Fusion 360 CAD modeling",
      "Custom enclosures and FDM/SLA 3D printing",
      "Small-batch manufacturing"
    ]
  },
  {
    "t": "Artificial Intelligence & Data",
    "d": "Intelligence built around your signals, images and workflows.",
    "i": [
      "Custom machine learning and biosignal processing",
      "Computer vision and predictive analytics",
      "Generative AI and LLM integration"
    ]
  },
  {
    "t": "Custom Software, Web & Mobile",
    "d": "Connected software that supports the entire product lifecycle.",
    "i": [
      "Full-stack web platforms and iOS/Android companion apps",
      "ERP and CRM systems",
      "Scalable cloud infrastructure on AWS, GCP and Azure"
    ]
  },
  {
    "t": "Design, Security & Growth",
    "d": "Thoughtful experiences and ongoing care for products built to last.",
    "i": [
      "UI/UX architecture and brand identity",
      "Security auditing",
      "Ongoing maintenance and AMC"
    ]
  }
];

export const STEPS = [
  {
    "t": "Discover",
    "d": "We immerse ourselves in your problem, users and constraints before writing a line of code or laying a circuit trace."
  },
  {
    "t": "Prototype",
    "d": "We build a functional proof of concept — hardware, software or both — to validate the core mechanics early."
  },
  {
    "t": "Build",
    "d": "We execute production engineering, rigorous QA and industrial/UI design polish in short, visible cycles."
  },
  {
    "t": "Support & Scale",
    "d": "We handle deployment, live monitoring and iterative upgrades as your user base grows."
  }
];

export const SERVICE_GROUPS = [
  { name: "Software development", icon: "code", color: "#5ce1e6", blurb: "Custom software built around your workflow, from small tools to enterprise platforms.", items: [
    ["Custom software", "Tailor-made applications for your exact business process."], ["ERP systems", "Inventory, billing, HR and accounts in one connected system."], ["CRM solutions", "Track leads, customers and sales pipelines."], ["SaaS product development", "Multi-tenant products with subscriptions and admin panels."], ["API development and integration", "Connect payment gateways, third-party tools and your own systems."], ["Legacy modernisation", "Move old software to modern, maintainable stacks."], ["Desktop applications", "Windows, macOS and Linux apps for offline work."], ["School and college management", "Admissions, attendance, fees, exams and results."], ["Hospital and clinic software", "Appointments, records, billing and pharmacy."], ["Billing and POS systems", "Fast checkout, GST invoices and stock tracking."] ] },
  { name: "Web development", icon: "globe", color: "#5aa9ff", blurb: "Fast, responsive websites and web apps that look great on every screen.", items: [
    ["Business websites", "Professional company sites that build trust."], ["Web applications", "Complex browser-based apps with dashboards and logins."], ["E-commerce stores", "Online shops with payments, carts and order tracking."], ["CMS and WordPress", "Sites your team can update without code."], ["Progressive web apps", "Installable, offline-ready web experiences."], ["Landing pages", "High-converting pages for launches and campaigns."], ["Portals and dashboards", "Customer, vendor and employee portals."], ["Website redesign", "Refresh an old site with a modern look and speed."], ["Booking and reservation systems", "Online booking for clinics, hotels and services."] ] },
  { name: "Mobile apps", icon: "phone", color: "#9be37a", blurb: "Native and cross-platform apps your users will actually keep.", items: [
    ["Android apps", "Native Kotlin and Java apps for the Play Store."], ["iOS apps", "Swift apps built for iPhone and iPad."], ["Cross-platform apps", "One codebase for both platforms with Flutter or React Native."], ["App UI redesign", "Modernise screens, flows and usability."], ["Delivery and on-demand apps", "Customer, driver and admin apps with live tracking."], ["Companion apps for devices", "Bluetooth and Wi-Fi apps that control your hardware."], ["App store publishing", "Store listings, review and release management."], ["App maintenance", "Updates, bug fixes and OS compatibility."] ] },
  { name: "AI and machine learning", icon: "spark", color: "#9b7bff", blurb: "Practical AI that predicts, sees, reads and talks.", items: [
    ["Custom ML models", "Models trained on your own data for prediction and classification."], ["Computer vision", "Object detection, face recognition and visual inspection."], ["Chatbots and virtual assistants", "Support and sales bots for web and WhatsApp."], ["Generative AI and LLM apps", "Content tools, copilots and document Q&A."], ["Natural language processing", "Text analysis, sentiment and translation."], ["Predictive analytics", "Forecast sales, demand and maintenance needs."], ["Speech and voice AI", "Voice commands, transcription and voice bots."], ["Recommendation engines", "Personalised products and content."], ["AI automation", "Automate repetitive office and data tasks."] ] },
  { name: "IoT and embedded", icon: "chip", color: "#ffb547", blurb: "Smart devices, from sensor and circuit board to cloud dashboard.", items: [
    ["Embedded firmware", "Reliable code for ESP32, Arduino, STM32 and ARM."], ["PCB design", "Schematics, layout and prototype boards."], ["Sensor integration", "Temperature, motion, gas, biosignal and more."], ["IoT cloud platforms", "Device management, data storage and alerts."], ["Home and building automation", "Smart lighting, security and energy control."], ["Industrial monitoring", "Machine health, energy use and remote control."], ["Smart agriculture", "Irrigation, greenhouse and livestock systems."], ["Wearable devices", "Low-power wearables with mobile companion apps."], ["Robotics and drones", "Control systems, navigation and automation."] ] },
  { name: "3D printing and design", icon: "cube", color: "#ff8a5c", blurb: "From an idea on paper to a printed part in your hand.", items: [
    ["FDM 3D printing", "Strong, affordable prints in PLA, PETG, ABS and TPU."], ["Resin (SLA) printing", "Fine-detail prints with smooth surfaces."], ["3D modelling and CAD design", "Precise models in Fusion 360, SolidWorks and Blender."], ["Product and enclosure design", "Custom cases for electronics and devices."], ["Rapid prototyping", "Test fit, form and function in days."], ["Functional and spare parts", "Brackets, gears, mounts and replacement parts."], ["3D scanning and reverse engineering", "Turn real objects into editable 3D models."], ["Architectural and scale models", "Building, site and product models for presentations."], ["Custom gifts and figurines", "Personalised models, trophies and keepsakes."], ["Medical and educational models", "Anatomy, teaching aids and lab fixtures."], ["Jigs, fixtures and tooling", "Workshop aids that speed up production."], ["Small-batch production", "Short runs without expensive moulds."], ["Post-processing and painting", "Sanding, priming, painting and finishing."], ["STL file repair and optimisation", "Fix broken models so they print right."], ["3D rendering and visualisation", "Photo-real renders and turntable animations."] ] },
  { name: "Healthcare technology", icon: "heart", color: "#ff5d73", blurb: "Medical-grade thinking for devices, data and digital care.", items: [
    ["Medical device prototyping", "From concept to a working, testable device."], ["Biosignal processing", "ECG, EEG and EMG analysis pipelines."], ["Remote patient monitoring", "Vitals from home, delivered to doctors."], ["Telemedicine platforms", "Video consults, prescriptions and records."], ["Health and fitness apps", "Tracking, coaching and wearable sync."], ["Health data dashboards", "Clear visual reports for clinicians."] ] },
  { name: "Cloud and DevOps", icon: "cloud", color: "#5ce1e6", blurb: "Infrastructure that scales up, stays up and costs less.", items: [
    ["Cloud migration", "Move to AWS, Azure or Google Cloud safely."], ["CI/CD pipelines", "Automated build, test and deploy."], ["Docker and Kubernetes", "Containerised, scalable deployments."], ["Server setup and management", "Linux servers, databases and monitoring."], ["Backup and disaster recovery", "Keep data safe and restore fast."], ["Cloud cost optimisation", "Cut your monthly cloud bill."], ["Hosting and domains", "Fast, secure hosting with SSL and email."] ] },
  { name: "Data and analytics", icon: "chart", color: "#9be37a", blurb: "Turn raw data into decisions.", items: [
    ["Business intelligence dashboards", "Power BI, Looker and custom dashboards."], ["Data engineering", "Pipelines, warehouses and ETL."], ["Database design", "Fast, well-structured SQL and NoSQL databases."], ["Data migration", "Move data between systems without loss."], ["Reports and automation", "Scheduled reports straight to your inbox."] ] },
  { name: "Cybersecurity and QA", icon: "shield", color: "#ff5d73", blurb: "Secure, tested software you can trust.", items: [
    ["Security audits", "Review code, servers and access for weak spots."], ["Vulnerability assessment", "Find and fix risks before attackers do."], ["Secure authentication", "Login, roles, two-factor and single sign-on."], ["Manual testing", "Careful human testing of every flow."], ["Automated testing", "Unit, integration and end-to-end test suites."], ["Performance and load testing", "Make sure it holds up under real traffic."] ] },
  { name: "Design and creative", icon: "pen", color: "#9b7bff", blurb: "Interfaces and brands people remember.", items: [
    ["UI/UX design", "Research-led interfaces for web and mobile."], ["Wireframes and prototypes", "Clickable prototypes to test ideas early."], ["Brand identity", "Logos, colours and brand guidelines."], ["3D product design", "Enclosures and product renders for hardware."], ["Motion graphics and video", "Explainer videos and product animations."], ["Graphic design", "Brochures, social posts and presentations."] ] },
  { name: "Digital marketing", icon: "megaphone", color: "#ffb547", blurb: "Get found, get clicks, get customers.", items: [
    ["Search engine optimisation", "Rank higher on Google for what you sell."], ["Social media marketing", "Content and campaigns that grow your audience."], ["Google and Meta ads", "Paid campaigns with clear tracking."], ["Content writing", "Website copy, blogs and product descriptions."], ["Email marketing", "Newsletters and automated email journeys."] ] },
  { name: "R&D, consulting and training", icon: "flask", color: "#5aa9ff", blurb: "Explore new ideas with a team that builds them.", items: [
    ["Feasibility studies", "Find out if an idea can work before you invest."], ["Proof of concept", "A working demo to show investors or partners."], ["Technology consulting", "Choose the right stack, architecture and team."], ["Research partnerships", "Joint projects with universities and labs."], ["Academic and student projects", "Guidance for final-year and research projects."], ["Workshops and training", "Hands-on courses in AI, IoT and development."], ["Startup MVP development", "Launch a first version quickly and affordably."] ] },
  { name: "Support and maintenance", icon: "wrench", color: "#9be37a", blurb: "We stay with you after launch.", items: [
    ["Annual maintenance (AMC)", "Updates, fixes and monitoring on a yearly plan."], ["IT support", "Help for your team's systems and software."], ["Performance optimisation", "Make slow apps and sites fast again."], ["Feature enhancements", "Keep improving as your business grows."] ] },
];
export const ICONS = {
  code: "M8 6l-6 6 6 6M16 6l6 6-6 6", globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18",
  phone: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2", spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6",
  chip: "M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4", heart: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  cloud: "M7 18a5 5 0 01-.6-10A6 6 0 0118 9a4.5 4.5 0 01-1 9z", chart: "M4 20V11M10 20V5M16 20v-6M2 20h20",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4", pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  megaphone: "M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1zM17 9a4 4 0 010 6", flask: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3",
  cube: "M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12v10M12 12L3 7",
  wrench: "M14.5 6.5a4 4 0 005 5L13 18a2.1 2.1 0 01-3-3l6.5-6.5M14.5 6.5L17 4",
};
export const TECH = ["React", "Next.js", "Node.js", "Python", "Flutter", "React Native", "TensorFlow", "PyTorch", "ESP32", "Arduino", "STM32", "AWS", "Google Cloud", "Azure", "Firebase", "MongoDB", "PostgreSQL", "Docker", "Kubernetes", "MQTT", "OpenAI", "Figma", "Fusion 360", "SolidWorks", "Blender", "3D printing"];
export const INDUSTRIES = [["Healthcare", "#ff5d73"], ["Agriculture", "#ffb547"], ["Education", "#5aa9ff"], ["Manufacturing", "#5ce1e6"], ["Retail and e-commerce", "#9be37a"], ["Research labs", "#9b7bff"], ["Startups", "#ffb547"], ["Finance", "#5ce1e6"], ["Logistics", "#5aa9ff"], ["Real estate", "#9be37a"], ["Hospitality", "#ff5d73"], ["Government and NGOs", "#9b7bff"]];
export const ALL_SERVICES = SERVICE_GROUPS.flatMap(g => g.items.map(i => i[0]));

export const FAQS = [
  ["How much does a project cost?", "It depends on the scope. After a short discovery call we send a clear quote — fixed or in phases — so you know the cost before any work starts."],
  ["How long does a project take?", "A business website usually takes a few weeks, apps and custom software a few months, and hardware prototypes depend on parts and testing. You get a timeline along with the quote."],
  ["Will you sign an NDA?", "Yes. We're happy to sign a non-disclosure agreement before you share the details of your idea."],
  ["Who owns the code and designs?", "You do. Once the project is paid for, we hand over the source code, design files and documentation."],
  ["Do you provide support after launch?", "Yes. We offer maintenance plans that cover bug fixes, updates, hosting help and new features."],
  ["Can you 3D print from my file?", "Yes. Send an STL, OBJ or STEP file. No file? We can model it from a sketch, a photo or measurements."],
  ["Do you work with clients outside our city?", "Yes. We work remotely over video calls and shared progress links, and ship hardware and printed parts by courier."],
];
export const SETTINGS_FIELDS = [
  ["analyticsId", "Google Analytics measurement ID", "G-XXXXXXXXXX"],
  ["name", "Company name", "Integrative Tech Solutions", true], ["about", "Short company description (footer)", "", true, true],
  ["email", "Contact email", "hello@yourcompany.com"], ["phone", "Phone", "+91 98765 43210"],
  ["whatsapp", "WhatsApp number (with country code)", "+91 98765 43210"], ["hours", "Working hours", "Mon–Sat, 10 am – 7 pm"],
  ["founded", "Year founded", "2023"], ["mapUrl", "Google Maps link to your office", "https://maps.google.com/…"],
  ["address", "Office address", "", true, true],
  ["linkedin", "LinkedIn URL", "https://linkedin.com/company/…"], ["instagram", "Instagram URL", "https://instagram.com/…"],
  ["youtube", "YouTube URL", "https://youtube.com/@…"], ["github", "GitHub URL", "https://github.com/…"],
];
export const SOCIAL = {
  linkedin: "M4 9h4v11H4zM6 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6c.6-1 1.9-1.9 3.6-1.9 3 0 3.4 2 3.4 4.6V20h-4v-5.6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-4z",
  instagram: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01",
  youtube: "M21.5 7a2.6 2.6 0 00-1.8-1.8C18 4.8 12 4.8 12 4.8s-6 0-7.7.4A2.6 2.6 0 002.5 7C2 8.6 2 12 2 12s0 3.4.5 5a2.6 2.6 0 001.8 1.8c1.7.4 7.7.4 7.7.4s6 0 7.7-.4a2.6 2.6 0 001.8-1.8c.5-1.6.5-5 .5-5s0-3.4-.5-5zM10 15V9l5 3z",
  github: "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
};
export const waLink = n => "https://wa.me/" + String(n || "").replace(/\D/g, "");
