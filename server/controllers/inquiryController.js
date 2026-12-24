import { z } from "zod";
import { ENV } from "../config/env.js";
import { createInquiry } from "../services/inquiryService.js";
import { normalizeIndianPhone, sanitizeText } from "../utils/sanitize.js";

const inquirySchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please enter your full name (at least 2 characters).").max(80, "Name is too long.")),
  phone: z
    .string()
    .transform((v) => normalizeIndianPhone(v))
    .refine((v) => v !== null, {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  eventType: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please select a celebration type.").max(80)),
  eventDate: z
    .string()
    .optional()
    .default("")
    .transform((v) => sanitizeText(v))
    .refine(
      (val) => {
        if (!val) return true;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
        const parsed = new Date(`${val}T00:00:00Z`);
        if (Number.isNaN(parsed.getTime())) return false;
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        const maxDate = new Date(today);
        maxDate.setUTCFullYear(maxDate.getUTCFullYear() + 3);
        return parsed >= today && parsed <= maxDate;
      },
      { message: "Please select a valid upcoming date within the next 3 years." }
    ),
  guests: z.string().optional().default("").transform(sanitizeText).pipe(z.string().max(40)),
  city: z.string().optional().default("").transform(sanitizeText).pipe(z.string().max(80)),
  notes: z.string().optional().default("").transform(sanitizeText).pipe(z.string().max(600, "Notes must be under 600 characters.")),
  website: z.string().optional().default(""),
  _startedAt: z.number().optional(),
});

export function getHealth(_req, res) {
  res.json({
    status: "ok",
    application: "EVENT.9TEEN",
    tagline: "Make Every Moment Count.",
    whatsapp: ENV.DISPLAY_PHONE,
  });
}

export async function postInquiry(req, res, next) {
  try {
    const parsed = inquirySchema.safeParse(req.body || {});
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return res.status(400).json({
        error: firstIssue?.message || "Invalid inquiry details.",
        fields: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;

    // Honeypot spam check
    if (data.website && data.website.trim().length > 0) {
      return res.status(400).json({ error: "Submission rejected." });
    }

    // Timing check (reject automated instant posts under 1.2s)
    if (typeof data._startedAt === "number" && Date.now() - data._startedAt < 1200) {
      return res.status(429).json({ error: "Please take a moment before submitting your inquiry." });
    }

    const result = await createInquiry(data);
    return res.status(201).json({
      success: true,
      referenceId: result.referenceId,
      whatsappUrl: result.whatsappUrl,
    });
  } catch (err) {
    return next(err);
  }
}
