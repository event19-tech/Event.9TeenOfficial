import crypto from "crypto";
import { inquiryRepository } from "../repositories/inquiryRepository.js";
import { buildWhatsAppLink } from "../utils/sanitize.js";

export function generateReferenceId() {
  const ts = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `E9-${ts}${rand}`;
}

export async function createInquiry(validatedData) {
  const referenceId = generateReferenceId();

  const record = {
    referenceId,
    name: validatedData.name,
    phone: validatedData.phone,
    eventType: validatedData.eventType,
    eventDate: validatedData.eventDate || "",
    guests: validatedData.guests || "",
    city: validatedData.city || "",
    notes: validatedData.notes || "",
    createdAt: new Date().toISOString(),
  };

  await inquiryRepository.save(record);

  const waLines = [
    "Namaste EVENT.9TEEN! I'd like to discuss an upcoming celebration.",
    `*Ref:* ${referenceId}`,
    `*Name:* ${record.name}`,
    `*Phone:* ${record.phone}`,
    `*Event:* ${record.eventType}`,
    record.eventDate ? `*Date:* ${record.eventDate}` : null,
    record.guests ? `*Guests:* ${record.guests}` : null,
    record.city ? `*City/Venue:* ${record.city}` : null,
    record.notes ? `*Notes:* ${record.notes}` : null,
  ].filter(Boolean);

  return {
    referenceId,
    whatsappUrl: buildWhatsAppLink(waLines.join("\n")),
  };
}
