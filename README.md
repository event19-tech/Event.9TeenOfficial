# EVENT.9TEEN — Indian Celebration & Event Management Website

**Brand:** EVENT.9TEEN  
**Tagline:** Make Every Moment Count.  
**WhatsApp & Phone:** +91 9054432257  
**Instagram:** [@EVENT.9TEEN](https://www.instagram.com/event.9teen/)

---

## Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4 (`@tailwindcss/vite`), GSAP + ScrollTrigger, Framer Motion, React Router, Lucide React
- **Backend:** Node.js, Express (ES Modules), Helmet, CORS, Compression, Express Rate Limit, Zod
- **Persistence:** Serialized atomic JSON storage (`server/inquiries.json`) behind a repository abstraction (`server/repositories/inquiryRepository.js`) ready for MongoDB or PostgreSQL migration.

---

## Project Structure
```text
client/
  src/
    animations/   # GSAP & Framer Motion presets
    components/   # Preloader, Logo, Navbar, IndianToran, FloatingWhatsApp, Legal pages
    data/         # 46 celebration formats, gallery concepts, process steps, FAQs
    hooks/        # Scroll state & active section observer
    sections/     # Hero, CraftsmanshipStrip, Portfolio, AestheticGallery, Process, Why, Brief, FAQ, Footer
    styles/       # Royal Indian colour system & animations
    utils/        # WhatsApp deep-link & Indian phone validation
server/
  config/         # Environment variables & paths
  controllers/    # Zod-validated inquiry & SEO controllers
  middleware/     # Helmet, CORS allowlist, rate limiters, error handler
  repositories/   # Atomic serialized JSON repository with retention policy
  routes/         # Express API routes
  services/       # Inquiry reference ID & WhatsApp link service
  utils/          # Sanitization & phone normalization
```

---

## Installation & Development

1. **Install dependencies:**
   ```bash
   npm install
   npm --prefix client install
   ```

2. **Configure environment (optional for local dev):**
   Copy `.env.example` to `.env` and set `SITE_URL` and `ALLOWED_ORIGINS` for production.

3. **Run development servers (Express `:5000` + Vite HMR `:5173`):**
   ```bash
   npm run dev
   ```

4. **Build for production & start server:**
   ```bash
   npm run build
   npm start
   ```

---

## API Documentation

### `GET /api/health`
Returns service status, application name, and WhatsApp contact.

### `POST /api/inquiries`
Validates and persists an event brief, returning a unique `E9-` reference ID and encoded WhatsApp deep-link. Rate-limited (12 requests / 15 min per IP) with honeypot and timing spam checks.

**Request Body:**
```json
{
  "name": "Aarav & Priya",
  "phone": "+91 9876543210",
  "eventType": "Haldi Ceremony",
  "eventDate": "2027-02-14",
  "guests": "50-150",
  "city": "Jaipur",
  "notes": "Marigold torans and brass urli courtyard styling."
}
```

**Response (`201 Created`):**
```json
{
  "success": true,
  "referenceId": "E9-XXXXX",
  "whatsappUrl": "https://wa.me/919054432257?text=..."
}
```

### SEO / GEO / AEO Endpoints
- `GET /sitemap.xml` — Dynamic XML sitemap
- `GET /robots.txt` — Crawler directives & sitemap reference
- `GET /llms.txt` — Structured brand and 46-event catalog summary

---

## Deploying to Vercel
This repository includes [vercel.json](vercel.json) and [api/index.js](api/index.js) for zero-config Vercel deployment:
1. Push your code to GitHub / GitLab / Bitbucket and import the project in Vercel.
2. Vercel automatically runs `npm install && npm --prefix client install`, `npm run build`, and serves `client/dist` alongside the `/api/*`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt` serverless routes.
3. Add environment variables in Vercel Project Settings: `NODE_ENV=production`, `SITE_URL=https://your-vercel-domain.vercel.app`, `ALLOWED_ORIGINS=https://your-vercel-domain.vercel.app`.
4. Note: On Vercel serverless, JSON persistence uses `/tmp/inquiries.json` (ephemeral across cold starts). Connect MongoDB or PostgreSQL to `server/repositories/inquiryRepository.js` for durable multi-instance storage.
