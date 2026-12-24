import React from "react";
import { motion } from "framer-motion";
import { BRAND, buildWhatsAppUrl } from "../utils/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Namaste EVENT.9TEEN! I'd like to discuss planning an upcoming celebration."
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 pb-safe">
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Chat with EVENT.9TEEN on WhatsApp at ${BRAND.phoneDisplay}`}
        className="inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl border border-white/25 min-h-[48px]"
        style={{
          backgroundColor: "#25D366",
          color: "#062111",
        }}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="text-xs sm:text-sm font-extrabold tracking-tight">WhatsApp</span>
      </motion.a>
    </div>
  );
}
