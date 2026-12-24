import { ENV } from "../config/env.js";

function resolveBaseUrl(req) {
  if (process.env.SITE_URL) return ENV.SITE_URL;
  const host = req.get("host");
  if (!host) return ENV.SITE_URL;
  return `${req.protocol || "https"}://${host}`;
}

export function getSitemap(req, res) {
  const baseUrl = resolveBaseUrl(req);
  const paths = [
    { path: "/", priority: "1.0" },
    { path: "/privacy-policy", priority: "0.4" },
    { path: "/terms", priority: "0.4" },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (entry) => `  <url>
    <loc>${baseUrl}${entry.path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res
    .header("Content-Type", "application/xml; charset=utf-8")
    .header("Cache-Control", "public, max-age=3600")
    .send(xml);
}

export function getRobots(req, res) {
  const baseUrl = resolveBaseUrl(req);
  res
    .header("Content-Type", "text/plain; charset=utf-8")
    .header("Cache-Control", "public, max-age=3600")
    .send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
}

export function getLlmsTxt(_req, res) {
  const content = `# EVENT.9TEEN — Make Every Moment Count.

> Indian Celebration & Event Management Studio specializing in Weddings, Traditional Ceremonies, Anniversaries, and Milestone Parties.

## Brand Identity
- Brand: EVENT.9TEEN
- Tagline: Make Every Moment Count.
- Phone & WhatsApp: ${ENV.DISPLAY_PHONE} (https://wa.me/${ENV.WHATSAPP_NUMBER})
- Email: ${ENV.EMAIL}
- Instagram: ${ENV.INSTAGRAM_URL}

## Celebration Categories (46 Formats)
1. SHUBH VIVAH — Weddings & Pre-Wedding Celebrations:
   Engagement Ceremony, Ring Ceremony, Haldi Ceremony, Mehendi Ceremony, Sangeet Night, Wedding Ceremony, Wedding Reception, Pre-Wedding Celebration, Post-Wedding Party, Destination Wedding, Bridal Shower.
2. PARAMPARA — Family & Sacred Traditions:
   Bachelor Party, Bachelorette Party, Family Get-Together, Wedding Anniversary Function, Baby Shower, Godh Bharai, Naming Ceremony, Mundan Ceremony, Housewarming Ceremony, Griha Pravesh.
3. MILAN & PREM — Anniversaries & Romantic Experiences:
   Wedding Anniversary, First Anniversary, Silver Jubilee Anniversary, Golden Jubilee Anniversary, Romantic Dinner Setup, Surprise Date Planning, Marriage Proposal, Engagement Anniversary, Couple Photoshoot Event, Valentine's Day Celebration, Private Candlelight Dinner.
4. JASHN & UTSAV — Birthdays & Social Milestones:
   Child's Birthday Party, Adults' Birthday Party, Surprise Birthday Party, Theme Birthday Party, Luxury Birthday Party, Pool Birthday Party, Rooftop Birthday Party, Half Birthday Celebration, Sweet 16 & 17 Birthday Party, 18 to 50 Birthday Party, Retirement Party, Farewell Party, Welcome Party, Reunion Party.
`;

  res
    .header("Content-Type", "text/plain; charset=utf-8")
    .header("Cache-Control", "public, max-age=3600")
    .send(content);
}
