const rawPhone = import.meta.env.VITE_PHONE_RAW || "9054432257";
const waNumber = import.meta.env.VITE_WHATSAPP_NUMBER || `91${rawPhone}`;

export const BRAND = {
  name: "EVENT.9TEEN",
  tagline: "Make Every Moment Count.",
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || `+91 ${rawPhone}`,
  phoneRaw: rawPhone,
  email: import.meta.env.VITE_CONTACT_EMAIL || "event9teenoffical@gmail.com",
  whatsappNumber: waNumber,
  whatsappBase: `https://wa.me/${waNumber}`,
  instagramHandle: "@EVENT.9TEEN",
  instagramUrl: "https://www.instagram.com/event.9teen/",
};

export function buildWhatsAppUrl(message) {
  if (!message) return BRAND.whatsappBase;
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function validateIndianPhone(raw = "") {
  const digits = String(raw).replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return true;
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]\d{9}$/.test(digits.slice(2))) return true;
  return false;
}
