import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { HeartHandshake, Sparkles, Eye, Layers, CalendarCheck2, Users } from "lucide-react";
import { WHY_PILLARS } from "../data/eventsData";
import { animateRevealOnScroll } from "../animations/motionSystem";

const PILLAR_ICONS = [HeartHandshake, Sparkles, Eye, Layers, CalendarCheck2, Users];

export default function WhyEvent9Teen() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateRevealOnScroll(sectionRef.current, ".why-card", { y: 20, stagger: 0.08 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl surface-ivory-silk border border-[#C89A45]/50 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="max-w-2xl mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9F1239]">
              Why EVENT.9TEEN
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1334]">
              We Don&apos;t Just Organize Events.{" "}
              <span className="italic text-[#9F1239]">We Create Moments Worth Remembering.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="why-card rounded-2xl border border-[#C89A45]/35 bg-white/75 p-5 space-y-2.5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A1334] border border-[#C89A45]/45 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#F4B942]" strokeWidth={1.85} />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#0A1334]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2A355C] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
