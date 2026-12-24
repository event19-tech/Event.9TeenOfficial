import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Phone, Mail, Sparkles } from "lucide-react";
import Logo from "../components/Logo";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { BRAND, buildWhatsAppUrl } from "../utils/whatsapp";
import { EVENT_CATEGORIES } from "../data/eventsData";
import { EASE_LUXURY } from "../animations/motionSystem";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#C89A45]/35 bg-[#080F29] bg-indian-jaali pt-12 pb-24 sm:pb-14 overflow-hidden">
      {/* Warm Atmospheric Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(244, 185, 66, 0.12), transparent 55%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Royal Invitation Footer CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_LUXURY }}
          className="mb-12 rounded-3xl border border-[#C89A45]/45 bg-gradient-to-r from-[#111F4D] via-[#182B66] to-[#111F4D] p-6 sm:p-8 lg:p-10 ornate-double-frame flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F4B942]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A1E]" />
              <span>Shubh Aarambh</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#FFF8EC]">
              Ready to Begin Your Celebration?
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5F0]">
              Reach our planning studio directly on WhatsApp or email us your vision for a personalized consultation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={buildWhatsAppUrl("Namaste EVENT.9TEEN! I'd like to plan an upcoming celebration.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-extrabold shadow-lg min-h-[46px]"
              style={{
                backgroundColor: "#25D366",
                color: "#062111",
              }}
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${BRAND.email}?subject=Event%20Inquiry%20-%20EVENT.9TEEN`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold border border-[#C89A45]/45 bg-[#080F29]/80 text-[#FFF8EC] hover:border-[#F4B942] transition-colors min-h-[46px]"
            >
              <Mail className="w-4 h-4 text-[#F4B942] shrink-0" />
              <span>{BRAND.email}</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          <div className="space-y-3">
            <Logo />
            <p className="text-xs sm:text-sm text-[#CBD5F0] leading-relaxed">
              Indian celebration and event styling studio crafting memorable weddings, sacred traditions, milestone anniversaries, and bespoke parties.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5F0]">
              <li><a href="/#services" className="hover:text-[#F4B942] transition-colors">Celebrations</a></li>
              <li><a href="/#aesthetic" className="hover:text-[#F4B942] transition-colors">Our Aesthetic</a></li>
              <li><a href="/#experiences" className="hover:text-[#F4B942] transition-colors">Experiences</a></li>
              <li><a href="/#planner" className="hover:text-[#F4B942] transition-colors">Plan Your Event</a></li>
              <li><a href="/#faq" className="hover:text-[#F4B942] transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
              Celebration Categories
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5F0]">
              {EVENT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a href="/#services" className="hover:text-[#F4B942] transition-colors">
                    {cat.heritageLabel} &mdash; {cat.title.split("&")[0].trim()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-[#FFF8EC] hover:text-[#F4B942] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F4B942]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 text-[#FFF8EC] hover:text-[#F4B942] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F4B942] shrink-0" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl("Namaste EVENT.9TEEN! I'd like to discuss an event.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFF8EC] hover:text-[#25D366] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp Concierge</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFF8EC] hover:text-[#F4B942] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#F4B942]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Ornamental Bar */}
        <div className="mt-10 pt-6 border-t border-[#C89A45]/25 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#CBD5F0] text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} EVENT.9TEEN. Make Every Moment Count.</p>
          <p>
            &copy; Developed by{" "}
            <a
              href="https://shristicodex.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F4B942] hover:underline"
            >
              ShristiCodex
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#F4B942] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F4B942] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
