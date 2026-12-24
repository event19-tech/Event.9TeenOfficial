import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, "..", "..");
export const SERVER_DIR = path.resolve(__dirname, "..");
export const CLIENT_DIST = path.join(ROOT_DIR, "client", "dist");
export const INQUIRIES_FILE = process.env.VERCEL
  ? path.join("/tmp", "inquiries.json")
  : path.join(SERVER_DIR, "inquiries.json");

const rawOrigins = process.env.ALLOWED_ORIGINS || "";
const parsedOrigins = rawOrigins
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export const ENV = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  IS_PROD: process.env.NODE_ENV === "production",
  SITE_URL: (process.env.SITE_URL || "http://localhost:5000").replace(/\/+$/, ""),
  ALLOWED_ORIGINS: parsedOrigins,
  INQUIRY_RETENTION_DAYS: Math.max(1, Number(process.env.INQUIRY_RETENTION_DAYS) || 90),
  WHATSAPP_NUMBER: "919054432257",
  DISPLAY_PHONE: "+91 9054432257",
  EMAIL: "event9teenoffical@gmail.com",
  INSTAGRAM_URL: "https://www.instagram.com/event.9teen/",
};
