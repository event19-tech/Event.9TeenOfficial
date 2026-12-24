import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { EVENT_CATEGORIES } from "../data/eventsData";
import { MandalaDivider } from "../components/IndianToran";
import { EASE_LUXURY } from "../animations/motionSystem";

function CategoryEditorialHeader({ category }) {
  return (
    <div className="relative h-36 sm:h-44 overflow-hidden rounded-t-3xl bg-[#080F29]">
      <svg
        viewBox="0 0 600 220"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`cat-glow-${category.id}`} cx="75%" cy="35%" r="65%">
            <stop offset="0%" stopColor={category.accent} stopOpacity="0.42" />
            <stop offset="100%" stopColor="#080F29" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="220" fill="#0B1538" />
        <rect width="600" height="220" fill={`url(#cat-glow-${category.id})`} />
        <path
          d="M120 220 V96 C120 46 168 18 300 18 C432 18 480 46 480 96 V220"
          stroke={category.accent}
          strokeOpacity="0.45"
          strokeWidth="1.8"
          fill="none"
        />
        <circle cx="485" cy="65" r="54" stroke={category.accent} strokeOpacity="0.22" strokeWidth="1" fill="none" />
        <circle cx="485" cy="65" r="32" stroke={category.accent} strokeOpacity="0.34" strokeWidth="1" fill="none" />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-[#080F29] via-[#080F29]/45 to-transparent" />

      <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
        <div>
          <span
            className="text-[11px] font-bold uppercase tracking-[0.22em]"
            style={{ color: category.accent }}
          >
            {category.heritageLabel}
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFF8EC] leading-tight">
            {category.title}
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#080F29]/85 border border-[#C89A45]/45 text-[#F4B942] shrink-0">
          {category.events.length} Experiences
        </span>
      </div>
    </div>
  );
}

export default function CelebrationPortfolio({ selectedEvent, onSelectEvent }) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENT_CATEGORIES.filter(
      (cat) => selectedCat === "all" || cat.id === selectedCat
    )
      .map((cat) => ({
        ...cat,
        events: q
          ? cat.events.filter((ev) => ev.toLowerCase().includes(q))
          : cat.events,
      }))
      .filter((cat) => cat.events.length > 0);
  }, [selectedCat, query]);

  return (
    <section id="services" className="py-12 sm:py-20">
      <MandalaDivider label="Celebration Portfolio" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
              <Sparkles className="w-4 h-4 text-[#FF8A1E]" />
              <span>46 Curated Celebrations</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF8EC]">
              Every Ceremony, Ritual &amp; Milestone
            </h2>
            <p className="text-sm sm:text-base text-[#CBD5F0]">
              Search across all 46 celebration formats or filter by category. Select any occasion to prefill your event brief.
            </p>
          </div>

          <div className="relative w-full lg:w-84">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#CBD5F0]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Haldi, Godh Bharai, Rooftop..."
              aria-label="Search celebrations"
              className="w-full pl-10 pr-10 py-3 rounded-full border border-[#C89A45]/35 bg-[#111F4D] text-base sm:text-sm text-[#FFF8EC] placeholder:text-[#CBD5F0]/65 focus:outline-none focus:border-[#F4B942]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[#CBD5F0] hover:text-[#FFF8EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Horizontal Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-7">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap border transition-all cursor-pointer min-h-[42px]"
            style={{
              background:
                selectedCat === "all"
                  ? "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)"
                  : "#111F4D",
              color: selectedCat === "all" ? "#080F29" : "#FFF8EC",
              borderColor:
                selectedCat === "all" ? "#F4B942" : "rgba(200, 154, 69, 0.25)",
            }}
          >
            All Experiences (46)
          </button>
          {EVENT_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap border transition-all cursor-pointer min-h-[42px]"
                style={{
                  background: active
                    ? "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)"
                    : "#111F4D",
                  color: active ? "#080F29" : "#FFF8EC",
                  borderColor: active ? "#F4B942" : "rgba(200, 154, 69, 0.25)",
                }}
              >
                {cat.heritageLabel}
              </button>
            );
          })}
        </div>

        {filteredCategories.length === 0 ? (
          <div className="rounded-3xl surface-ivory-silk border border-[#C89A45]/45 p-8 text-center">
            <p className="text-base font-bold text-[#0A1334]">
              No matching celebration found for &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#2A355C] mt-1 mb-5">
              Clear your search to browse all 46 formats, or describe your custom celebration in the brief below.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCat("all");
                }}
                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border border-[#0A1334]/25 text-[#0A1334] cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onSelectEvent(query)}
                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer bg-[#0A1334] text-[#F4B942]"
              >
                Request Custom Event
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredCategories.map((cat) => (
                <motion.article
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE_LUXURY }}
                  className="group rounded-3xl surface-ivory-silk border border-[#C89A45]/45 flex flex-col justify-between shadow-2xl overflow-hidden"
                >
                  <div>
                    <CategoryEditorialHeader category={cat} />

                    <div className="p-5 sm:p-6 space-y-5">
                      <p className="text-xs sm:text-sm text-[#2A355C] leading-relaxed font-medium">
                        {cat.shortDesc}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {cat.events.map((evName) => {
                          const isSelected = selectedEvent === evName;
                          return (
                            <button
                              key={evName}
                              type="button"
                              onClick={() => onSelectEvent(evName)}
                              className={`px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer min-h-[38px] ${
                                isSelected
                                  ? "bg-[#9F1239] text-[#FFF8EC] border-[#9F1239] shadow-sm"
                                  : "bg-white/80 text-[#0A1334] border-[#C89A45]/35 hover:bg-[#0A1334] hover:text-[#FFF8EC] hover:border-[#0A1334]"
                              }`}
                            >
                              {evName}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-[#C89A45]/25 bg-[#F5E8D0]/60 flex items-center justify-between text-xs">
                    <span className="text-[#2A355C] font-medium">Select any occasion to plan</span>
                    <button
                      type="button"
                      onClick={() => onSelectEvent(cat.events[0])}
                      className="inline-flex items-center gap-1.5 font-bold text-[#9F1239] hover:underline cursor-pointer"
                    >
                      <span>Explore Experiences</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
