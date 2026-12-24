import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, PenTool, ClipboardCheck, PartyPopper } from "lucide-react";
import { PROCESS_STEPS } from "../data/eventsData";
import { MandalaDivider } from "../components/IndianToran";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Compass, PenTool, ClipboardCheck, PartyPopper];

export default function ProcessTimeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      }

      gsap.from(".process-step", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experiences" ref={sectionRef} className="py-12 sm:py-20">
      <MandalaDivider label="The Event Experience" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="max-w-2xl mb-10 sm:mb-14 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C89A45]">
            Our Process
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF8EC]">
            From First Conversation to Final Applause
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5F0]">
            A calm, structured approach so you can stay present with your family and guests.
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative">
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-8 left-8 right-8 h-[2px] bg-gradient-to-r from-[#C89A45] via-[#F4B942] to-[#FF8A1E]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5 relative">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <div
                  key={step.number}
                  className="process-step relative flex lg:flex-col items-start gap-4 lg:gap-5 rounded-2xl border border-[#C89A45]/25 bg-[#111F4D]/85 p-5 sm:p-6"
                >
                  <div className="relative z-10 w-14 h-14 rounded-2xl border border-[#F4B942]/45 bg-[#080F29] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#F4B942]" strokeWidth={1.75} />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C89A45]">
                      {step.number} &mdash; {step.title}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold text-[#FFF8EC] mt-1">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#CBD5F0] mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
