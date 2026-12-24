import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { animateRevealOnScroll, EASE_LUXURY } from "../animations/motionSystem";
import { MandalaDivider } from "../components/IndianToran";

const CELEBRATION_VIBES = [
  {
    id: "haldi-courtyard",
    vibeTag: "Sunlit Heritage",
    title: "Marigold Haldi Courtyard",
    eventType: "Haldi Ceremony",
    moodColors: ["#FF8A1E", "#F4B942", "#FFF8EC"],
    highlights: ["Fresh Genda Torans", "Brass Urli Petals", "Yellow Drapes & Dhol Vibe"],
    gradient: "from-[#451A03] via-[#7C2D12] to-[#1A0D05]",
    accent: "#F4B942",
  },
  {
    id: "sangeet-royal",
    vibeTag: "Electric & Regal",
    title: "Royal Sangeet & Cocktail",
    eventType: "Sangeet Night",
    moodColors: ["#0A1334", "#D92658", "#F4B942"],
    highlights: ["Jharokha LED Stage", "Warm Fairy Canopy", "Choreographed Entry Lighting"],
    gradient: "from-[#0A1334] via-[#2A1038] to-[#080F29]",
    accent: "#D92658",
  },
  {
    id: "candlelight-romance",
    vibeTag: "Intimate Twilight",
    title: "Candlelight Proposal & Dinner",
    eventType: "Private Candlelight Dinner",
    moodColors: ["#3B0722", "#D92658", "#F8E3A3"],
    highlights: ["Pillar Candle Aisle", "Blush Garden Roses", "Private Terrace Tablescape"],
    gradient: "from-[#2D0819] via-[#4C0D29] to-[#16050E]",
    accent: "#FB7185",
  },
  {
    id: "rooftop-bash",
    vibeTag: "Chic Social",
    title: "Midnight Rooftop Milestone",
    eventType: "Rooftop Birthday Party",
    moodColors: ["#0C4A6E", "#38BDF8", "#F4B942"],
    highlights: ["Organic Balloon Arch", "Neon & Gold Backdrop", "Rooftop Lounge Seating"],
    gradient: "from-[#082F49] via-[#0F172A] to-[#080F29]",
    accent: "#38BDF8",
  },
];

export default function CelebrationVibes({ onPickVibe }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateRevealOnScroll(sectionRef.current, ".vibe-card", { y: 24, stagger: 0.1 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-10 sm:py-16">
      <MandalaDivider label="Signature Event Vibes" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="max-w-2xl mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
            <Sparkles className="w-4 h-4 text-[#FF8A1E]" />
            <span>Curated Celebration Templates</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF8EC]">
            Feel the Vibe Before You Book
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5F0]">
            Pick a signature mood template below to prefill your Celebration Brief in one tap.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CELEBRATION_VIBES.map((vibe) => (
            <motion.article
              key={vibe.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              className={`vibe-card relative rounded-3xl border border-[#C89A45]/35 bg-gradient-to-b ${vibe.gradient} p-5 flex flex-col justify-between shadow-xl overflow-hidden`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: vibe.accent }}
                  >
                    {vibe.vibeTag}
                  </span>
                  <div className="flex items-center -space-x-1.5">
                    {vibe.moodColors.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 rounded-full border border-white/30"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-[#FFF8EC] leading-snug mb-3">
                  {vibe.title}
                </h3>

                <ul className="space-y-1.5 mb-5">
                  {vibe.highlights.map((h) => (
                    <li key={h} className="text-xs text-[#CBD5F0] flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: vibe.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onPickVibe(vibe.eventType)}
                className="w-full py-2.5 px-4 rounded-full border border-[#C89A45]/45 bg-[#080F29]/75 text-xs font-bold text-[#F4B942] hover:bg-[#F4B942] hover:text-[#080F29] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px]"
              >
                <span>Use This Vibe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
