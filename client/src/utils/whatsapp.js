export const BRAND = {
  name: "EVENT.9TEEN",
  tagline: "Make Every Moment Count.",
  phoneDisplay: "+91 9054432257",
  phoneRaw: "9054432257",
  email: "event9teenoffical@gmail.com",
  whatsappNumber: "919054432257",
  whatsappBase: "https://wa.me/919054432257",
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
