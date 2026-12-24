import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { ENV } from "../config/env.js";

export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"],
    },
  },
  crossOriginEmbedderPolicy: false,
});

export const corsMiddleware = cors({
  origin(origin, callback) {
    // Allow same-origin / server-to-server requests without Origin header
    if (!origin) return callback(null, true);
    if (!ENV.IS_PROD) return callback(null, true);
    if (ENV.ALLOWED_ORIGINS.length === 0 || ENV.ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed by CORS policy"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
  maxAge: 86400,
});

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again shortly." },
});

export const inquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many inquiry submissions from this connection. Please reach us directly on WhatsApp.",
  },
});

export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || (err.message?.includes("CORS") ? 403 : 500);
  const message =
    ENV.IS_PROD && status === 500
      ? "An unexpected error occurred. Please try again or contact us on WhatsApp."
      : err.message || "Request failed";

  res.status(status).json({ error: message });
}
