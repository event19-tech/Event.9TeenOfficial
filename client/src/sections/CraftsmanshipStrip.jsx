import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Flower2, Landmark, Sparkles, Palette } from "lucide-react";
import { CRAFTSMANSHIP_HIGHLIGHTS } from "../data/eventsData";
import { animateRevealOnScroll } from "../animations/motionSystem";

const ICONS = {
  floral: Flower2,
  jharokha: Landmark,
  scale: Sparkles,
  styling: Palette,
};

export default function CraftsmanshipStrip() {
  const stripRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateRevealOnScroll(stripRef.current, ".craft-item", { y: 20, stagger: 0.08 });
    }, stripRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={stripRef} className="pb-12 sm:pb-16 -mt-2 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CRAFTSMANSHIP_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICONS[item.id] || Sparkles;
            return (
              <div
                key={item.id}
                className="craft-item relative rounded-2xl surface-ivory-silk border border-[#C89A45]/45 p-5 shadow-xl overflow-hidden"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A1334] border border-[#C89A45]/50 flex items-center justify-center shadow-sm">
                    <Icon className="w-4 h-4 text-[#F4B942]" strokeWidth={1.85} />
                  </div>
                  <span className="font-editorial text-sm font-bold text-[#9F1239]/75">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="font-editorial text-xl font-bold text-[#0A1334]">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#2A355C] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
