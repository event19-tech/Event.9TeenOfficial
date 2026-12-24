import { ENV } from "../config/env.js";

/**
 * Strip HTML tags, control characters, and collapse excessive whitespace.
 */
export function sanitizeText(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normalize Indian phone numbers to +91XXXXXXXXXX when valid, or return cleaned digits.
 */
export function normalizeIndianPhone(raw = "") {
  const digits = String(raw).replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `+91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return `+${digits}`;
  }
  return null;
}

/**
 * Build a validated WhatsApp deep-link for EVENT.9TEEN.
 */
export function buildWhatsAppLink(message) {
  const base = `https://wa.me/${ENV.WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
