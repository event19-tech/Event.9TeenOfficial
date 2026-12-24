import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Sparkles, Compass } from "lucide-react";
import { IndianToranBanner } from "../components/IndianToran";

gsap.registerPlugin(ScrollTrigger);

function RoyalJharokhaShowcase() {
  return (
    <div className="relative rounded-[2rem] border border-[#C89A45]/35 bg-gradient-to-b from-[#172968] via-[#101E4B] to-[#080F29] p-4 sm:p-6 shadow-2xl overflow-hidden">
      {/* Rotating Golden Mandala Watermark */}
      <svg
        viewBox="0 0 300 300"
        className="w-72 h-72 sm:w-88 sm:h-88 absolute -top-14 -right-14 text-[#C89A45]/12 animate-mandala-slow pointer-events-none"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="150" cy="150" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="150" cy="150" r="105" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="150" cy="150" r="68" stroke="currentColor" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30} 150 150)`}>
            <path
              d="M150 12 Q166 55 150 96 Q134 55 150 12 Z"
              stroke="currentColor"
              strokeWidth="1"
              fill="currentColor"
              fillOpacity="0.18"
            />
          </g>
        ))}
      </svg>

      {/* Inner Jharokha Arch */}
      <div className="relative rounded-[1.5rem] border border-[#C89A45]/28 bg-[#080F29]/75 p-4 sm:p-6">
        <div className="aspect-[4/3] relative flex items-center justify-center">
          <svg viewBox="0 0 420 315" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="hero-diya-glow" cx="50%" cy="62%" r="54%">
                <stop offset="0%" stopColor="#FF8A1E" stopOpacity="0.36" />
                <stop offset="50%" stopColor="#F4B942" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#080F29" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hero-arch-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F8E3A3" />
                <stop offset="50%" stopColor="#F4B942" />
                <stop offset="100%" stopColor="#C89A45" />
              </linearGradient>
            </defs>

            <rect width="420" height="315" fill="url(#hero-diya-glow)" />

            {/* Outer Scalloped Mughal / Jharokha Arch */}
            <path
              d="M65 295 V145 C65 112 95 96 112 78 C132 56 162 28 210 28 C258 28 288 56 308 78 C325 96 355 112 355 145 V295"
              stroke="url(#hero-arch-gold)"
              strokeWidth="2.4"
            />
            <path
              d="M84 295 V150 C84 123 108 108 124 92 C142 74 168 48 210 48 C252 48 278 74 296 92 C312 108 336 123 336 150 V295"
              stroke="#C89A45"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 5"
            />

            {/* Hanging Jasmine & Marigold Strings */}
            {[122, 152, 182, 210, 238, 268, 298].map((x, i) => {
              const drop = 112 - Math.abs(i - 3) * 15;
              const startY = 56 + Math.abs(i - 3) * 12;
              return (
                <g key={x}>
                  <line
                    x1={x}
                    y1={startY}
                    x2={x}
                    y2={startY + drop}
                    stroke="#FFF8EC"
                    strokeOpacity="0.55"
                    strokeWidth="1.3"
                    strokeDasharray="2 5"
                  />
                  <circle
                    cx={x}
                    cy={startY + drop}
                    r={i === 3 ? 6 : 4.5}
                    fill={i % 2 === 0 ? "#FF8A1E" : "#F4B942"}
                  />
                  <circle cx={x} cy={startY + drop + 10} r="2.4" fill="#D92658" />
                </g>
              );
            })}

            {/* Sacred Brass Urli Base & Glowing Diyas */}
            <ellipse
              cx="210"
              cy="266"
              rx="105"
              ry="14"
              fill="#C89A45"
              fillOpacity="0.16"
              stroke="#C89A45"
              strokeOpacity="0.4"
            />
            {[140, 280].map((dx) => (
              <g key={dx}>
                <path d={`M${dx - 13} 254 Q${dx} 266 ${dx + 13} 254 Z`} fill="#C89A45" />
                <path
                  d={`M${dx} 237 C${dx + 5} 245 ${dx + 5} 252 ${dx} 253 C${dx - 5} 252 ${dx - 5} 245 ${dx} 237 Z`}
                  fill="#FF8A1E"
                />
                <circle cx={dx} cy="247" r="2.5" fill="#F8E3A3" />
              </g>
            ))}

            {/* Center E9 Emblem */}
            <circle cx="210" cy="212" r="26" fill="#D92658" fillOpacity="0.22" stroke="#C89A45" strokeWidth="1.4" />
            <text
              x="210"
              y="220"
              textAnchor="middle"
              fill="#FFF8EC"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontWeight="700"
              fontSize="24"
            >
              E9
            </text>
          </svg>

          <div className="absolute top-1 left-1 right-1 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D92658] text-[#FFF8EC]">
              Royal Indian Heritage
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#080F29]/85 border border-[#C89A45]/40 text-[#F4B942]">
              46+ Celebrations
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#C89A45]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-editorial text-lg sm:text-xl font-semibold text-[#FFF8EC]">
            Bespoke Mandaps &amp; Floral Art
          </span>
          <span className="text-[#C89A45] font-semibold">Make Every Moment Count.</span>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ onPlanClick, onExploreClick }) {
  const heroRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-word", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.2,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (visualRef.current) {
        gsap.to(visualRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const line1 = ["Every", "Celebration", "Deserves"];
  const line2 = ["A", "Beautiful", "Beginning."];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-indian-jaali"
      style={{
        backgroundImage:
          "radial-gradient(circle at 75% 28%, rgba(255, 138, 30, 0.18), transparent 52%), radial-gradient(circle at 18% 72%, rgba(217, 38, 88, 0.14), transparent 50%)",
      }}
    >
      <IndianToranBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="hero-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C89A45]/35 bg-[#111F4D]/85 text-xs sm:text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#FF8A1E] shrink-0" />
              <span className="text-[#FFF8EC]">
                EVENT.9TEEN &bull; Indian Weddings, Traditions &amp; Milestones
              </span>
            </div>

            <h1 className="font-editorial font-semibold tracking-tight leading-[1.04] text-[clamp(2.35rem,7.2vw,4.9rem)] text-[#FFF8EC]">
              <span className="block">
                {line1.map((word) => (
                  <span key={word} className="hero-word inline-block mr-2.5 sm:mr-3">
                    {word}
                  </span>
                ))}
              </span>
              <span className="block italic text-metallic-gold">
                {line2.map((word) => (
                  <span key={word} className="hero-word inline-block mr-2.5 sm:mr-3">
                    {word}
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-reveal text-sm sm:text-base lg:text-lg text-[#CBD5F0] max-w-2xl leading-relaxed">
              From intimate moments to grand celebrations, we transform your special occasions into unforgettable experiences.
            </p>

            <div className="hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onPlanClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm sm:text-base font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer min-h-[48px]"
                style={{
                  background: "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)",
                  color: "#080F29",
                }}
              >
                <span>Plan Your Celebration</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#C89A45]/40 bg-[#111F4D]/80 text-[#FFF8EC] hover:border-[#F4B942] transition-all cursor-pointer min-h-[48px]"
              >
                <Compass className="w-4 h-4 text-[#F4B942]" />
                <span>Explore Our Experiences</span>
              </button>
            </div>
          </div>

          <div ref={visualRef} className="lg:col-span-5 hero-reveal will-change-transform">
            <RoyalJharokhaShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
