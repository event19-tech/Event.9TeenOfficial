import express from "express";
import compression from "compression";
import fs from "fs";
import path from "path";
import { ENV, CLIENT_DIST } from "./config/env.js";
import {
  securityHeaders,
  corsMiddleware,
  apiRateLimiter,
  errorHandler,
} from "./middleware/security.js";
import apiRoutes from "./routes/apiRoutes.js";
import { getSitemap, getRobots, getLlmsTxt } from "./controllers/seoController.js";

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(securityHeaders);
app.use(corsMiddleware);
app.use(compression());
app.use(express.json({ limit: "32kb" }));

// API Routes
app.use("/api", apiRateLimiter, apiRoutes);

// SEO / GEO / AEO Routes
app.get("/sitemap.xml", getSitemap);
app.get("/robots.txt", getRobots);
app.get("/llms.txt", getLlmsTxt);

// Static Frontend & SPA Fallback
if (fs.existsSync(CLIENT_DIST)) {
  app.use(
    express.static(CLIENT_DIST, {
      maxAge: ENV.IS_PROD ? "7d" : 0,
      etag: true,
    })
  );
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, "index.html"));
  });
}

app.use(errorHandler);

if (!process.env.VERCEL) {
  app.listen(ENV.PORT, () => {
    console.log(`EVENT.9TEEN server running on http://localhost:${ENV.PORT}`);
  });
}

export default app;
