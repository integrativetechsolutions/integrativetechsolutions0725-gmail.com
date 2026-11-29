# Integrative Tech Solutions — company website

A full company website with an admin panel.

- **Frontend:** React 18, Framer Motion, Vite (`client/`)
- **Backend:** Node.js, Express 5, MongoDB with Mongoose, JWT login, file uploads with Multer (`server/`)

## What's inside

**Public site**
Home, Projects (filterable), project detail pages with live photo galleries, Services (14 areas, 112 services), R&D lab, About us, Contact form, FAQ, footer with social links and a WhatsApp chat button.

**Admin panel** (`/#/admin`, password protected)
- Add, edit, delete and reorder projects
- Upload live photos and videos to any project (multi-upload, drag and drop, or the phone camera)
- Set a cover photo or video for each project, or keep the animated visual
- Read and delete contact form messages
- Edit company details: name, email, phone, WhatsApp, address, hours, Google Maps link and social media links

## Requirements

- Node.js 22.12 or newer — https://nodejs.org
- A MongoDB database. The free MongoDB Atlas cluster is enough: https://www.mongodb.com/atlas

## Run it on your computer

```bash
# 1. Install everything
npm ci
npm run install:all

# 2. Create the server settings file
cp server/.env.example server/.env
#    then open server/.env and fill in MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD and JWT_SECRET

# 3. Add the three starter projects (Heart Sync, Neuro Sync, Smart Egg Incubator)
npm run seed

# 4. Start the site
npm run dev
```

Open http://localhost:5173. The admin panel is at http://localhost:5173/#/admin — sign in with the ADMIN_EMAIL and ADMIN_PASSWORD from `server/.env`.

## Put it online

The simplest setup is one Node.js server that runs the API **and** serves the built website.

```bash
npm run install:all
npm run build      # builds client/dist
npm run seed       # first time only
npm start          # serves the site and API on PORT (default 5000)
```

**On a VPS (DigitalOcean, Hostinger VPS, AWS Lightsail, etc.)**
1. Install Node.js 22.12+, copy the project to the server and create `server/.env`.
2. Run the commands above. Keep it running with PM2: `npm i -g pm2 && pm2 start "npm start" --name its-website`.
3. Point your domain at the server with Nginx as a reverse proxy to port 5000 and add free HTTPS with Certbot.

**Deploy from GitHub to a Node.js host**

Connect the repository and select the `main` branch. Use the repository root as the working directory. Configure a MongoDB database and supply its URI and the admin secrets through the host’s environment settings. Set `NODE_ENV=production`. Run `npm run seed` once to add the starter projects.

Add your custom domain in the host dashboard, use the DNS record provided by the host, and enable HTTPS. The health check path is `/api/health`. When using a reverse proxy, set `TRUST_PROXY` to the trusted proxy addresses or subnets so rate limits use the visitor’s address. Use a single application instance with the local upload disk and in-memory rate limits.

- Build command: `npm run install:all && npm run build`
- Start command: `npm start`
- Add the variables from `server/.env.example` in the dashboard.
- **Important:** add a persistent disk mounted at `server/uploads`, otherwise uploaded photos are lost on every redeploy.

## Uploaded photos and videos

Files are saved to `server/uploads/` and served from `/uploads/...`. Back up this folder along with your database. Photos are resized in the browser before uploading; files can be up to 50 MB (JPG, PNG, WebP, GIF, AVIF, MP4, WebM, MOV).

## Project structure

```
client/                React website
  src/App.jsx          Routes and data loading
  src/data.js          Services, FAQs, industries, settings fields — edit text here
  src/components/      Navigation, footer, sections, animated visuals
  src/pages/           Home, Projects, Project detail, Services, Lab, About, Contact
  src/admin/           Login, admin panel, project editor, gallery uploader
  src/styles.css       Colours, fonts and layout
server/                API
  src/index.js         Express app
  src/routes/          auth, projects, settings, inquiries, upload
  src/models/          Project, Settings, Inquiry
  src/seed.js          Adds starter projects
  uploads/             Uploaded photos and videos
```

## API reference

| Method | Path | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/projects, /api/projects/:slug | Public |
| POST | /api/projects | Admin |
| PUT / DELETE | /api/projects/:slug | Admin |
| PUT | /api/projects/:slug/gallery | Admin |
| POST | /api/projects/reorder | Admin |
| GET | /api/settings | Public |
| PUT | /api/settings | Admin |
| POST | /api/inquiries | Public (rate limited) |
| GET / DELETE | /api/inquiries, /api/inquiries/:id | Admin |
| POST | /api/upload | Admin |
