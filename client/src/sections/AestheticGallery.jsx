import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";
import { AESTHETIC_INSPIRATIONS } from "../data/eventsData";
import { MandalaDivider } from "../components/IndianToran";
import { EASE_LUXURY } from "../animations/motionSystem";

function InspirationArtwork({ item }) {
  const [bg, accent, light] = item.palette;
  return (
    <svg
      viewBox="0 0 400 320"
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      preserveAspectRatio="xMidYMid slice"
      aria-label={`${item.title} — ${item.category}`}
    >
      <defs>
        <radialGradient id={`insp-${item.id}`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor={bg} stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="400" height="320" fill={bg} />
      <rect width="400" height="320" fill={`url(#insp-${item.id})`} />

      {/* Architectural Frame */}
      <path
        d="M60 300 V135 C60 72 122 36 200 36 C278 36 340 72 340 135 V300"
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M90 300 V142 C90 92 140 62 200 62 C260 62 310 92 310 142 V300"
        stroke={light}
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        fill="none"
      />

      {/* Hanging Garlands / Lights */}
      {[120, 160, 200, 240, 280].map((x, idx) => {
        const len = 95 - Math.abs(idx - 2) * 18;
        return (
          <g key={x}>
            <line x1={x} y1="54" x2={x} y2={54 + len} stroke={light} strokeOpacity="0.4" strokeWidth="1.2" />
            <circle cx={x} cy={54 + len} r={idx === 2 ? 6 : 4} fill={accent} />
          </g>
        );
      })}

      <ellipse cx="200" cy="272" rx="110" ry="14" fill={accent} fillOpacity="0.18" />
    </svg>
  );
}

export default function AestheticGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + AESTHETIC_INSPIRATIONS.length) % AESTHETIC_INSPIRATIONS.length));
  }, []);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % AESTHETIC_INSPIRATIONS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? AESTHETIC_INSPIRATIONS[activeIndex] : null;

  return (
    <section id="aesthetic" className="py-12 sm:py-20">
      <MandalaDivider label="Our Aesthetic" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="max-w-2xl mb-8 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
            <Sparkles className="w-4 h-4 text-[#FF8A1E]" />
            <span>Visual Inspiration Gallery</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF8EC]">
            Curated Decor &amp; Atmosphere Concepts
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5F0]">
            Explore our signature styling directions—from sunlit marigold courtyards and floral mandaps to candlelit proposals and rooftop milestones.
          </p>
        </div>

        {/* Editorial Masonry-style Responsive Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {AESTHETIC_INSPIRATIONS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_LUXURY }}
              className="break-inside-avoid group relative rounded-2xl border border-[#C89A45]/28 bg-[#111F4D] overflow-hidden shadow-lg"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942]"
                aria-label={`Open ${item.title} inspiration preview`}
              >
                <div
                  className={
                    item.aspect === "tall"
                      ? "aspect-[4/5]"
                      : item.aspect === "wide"
                      ? "aspect-[16/10]"
                      : "aspect-square"
                  }
                >
                  <InspirationArtwork item={item} />
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#080F29]/75 border border-[#C89A45]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5 text-[#F4B942]" />
                </div>

                <figcaption className="p-4 sm:p-5 border-t border-[#C89A45]/20 bg-[#111F4D]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C89A45]">
                    {item.category}
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[#FFF8EC] mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#CBD5F0] mt-1 leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#080F29]/92 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl border border-[#C89A45]/40 bg-[#111F4D] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close gallery preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#080F29]/85 border border-[#C89A45]/40 text-[#FFF8EC] flex items-center justify-center hover:border-[#F4B942] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/11]">
                <InspirationArtwork item={activeItem} />
              </div>

              <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-[#C89A45]/25">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C89A45]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#FFF8EC]">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5F0] mt-1">{activeItem.caption}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous concept"
                    className="w-10 h-10 rounded-full border border-[#C89A45]/35 bg-[#182B66] text-[#FFF8EC] flex items-center justify-center hover:border-[#F4B942] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next concept"
                    className="w-10 h-10 rounded-full border border-[#C89A45]/35 bg-[#182B66] text-[#FFF8EC] flex items-center justify-center hover:border-[#F4B942] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
