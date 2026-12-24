import React, { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { BRAND, buildWhatsAppUrl } from "../utils/whatsapp";
import { useScrolled, useActiveSection } from "../hooks/useScrollState";
import { EASE_LUXURY } from "../animations/motionSystem";

const NAV_LINKS = [
  { id: "services", label: "Celebrations" },
  { id: "aesthetic", label: "Our Aesthetic" },
  { id: "experiences", label: "Experiences" },
  { id: "planner", label: "Plan Your Event" },
  { id: "faq", label: "FAQs" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(24);
  const activeId = useActiveSection(NAV_LINKS.map((l) => l.id));
  const location = useLocation();
  const navigate = useNavigate();

  function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerOffset = 74;
    const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  }

  function handleNavClick(sectionId) {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => scrollToSection(sectionId), 120);
      });
      return;
    }

    // Wait one frame after closing fixed drawer, then scroll smoothly
    requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });
  }

  const waQuickLink = buildWhatsAppUrl(
    "Namaste EVENT.9TEEN! I'd like to discuss planning a celebration."
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300 will-change-transform ${
        scrolled || menuOpen
          ? "bg-[#080F29]/95 backdrop-blur-md border-b border-[#C89A45]/30 shadow-lg"
          : "bg-[#0A1334]/75 backdrop-blur-sm border-b border-[#C89A45]/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === "/" && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942] rounded ${
                  isActive ? "text-[#F4B942]" : "text-[#CBD5F0] hover:text-[#FFF8EC]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-[#F4B942] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#C89A45]/35 bg-[#111F4D]/75 text-xs font-semibold text-[#FFF8EC] hover:border-[#F4B942] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>{BRAND.phoneDisplay}</span>
          </a>

          <a
            href={waQuickLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-md transition-transform active:scale-95 min-h-[40px]"
            style={{
              background: "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)",
              color: "#080F29",
            }}
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="hidden min-[360px]:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#C89A45]/35 bg-[#111F4D]/90 text-[#FFF8EC] cursor-pointer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_LUXURY }}
            className="lg:hidden border-t border-[#C89A45]/25 bg-[#080F29]/98 backdrop-blur-lg max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-2xl"
          >
            <nav className="px-4 py-4 space-y-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = location.pathname === "/" && activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full px-4 py-3.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer min-h-[46px] ${
                      isActive
                        ? "border-[#F4B942] bg-[#182B66] text-[#F4B942]"
                        : "border-[#C89A45]/25 bg-[#111F4D]/90 text-[#FFF8EC] active:bg-[#182B66]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, "")}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-xl border border-[#C89A45]/35 bg-[#182B66]/70 text-sm font-semibold text-[#F4B942] min-h-[46px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
