import React from "react";

export function IndianToranBanner() {
  const loops = Array.from({ length: 14 }, (_, i) => i);

  return (
    <div
      className="w-full overflow-hidden pointer-events-none select-none relative z-20 -mb-2 sm:-mb-4"
      aria-hidden="true"
    >
      <div className="min-w-[920px] sm:min-w-full flex justify-center">
        <svg
          viewBox="0 0 1400 76"
          className="w-full h-11 sm:h-14 md:h-[68px]"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          <defs>
            <linearGradient id="toran-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8E3A3" />
              <stop offset="100%" stopColor="#C89A45" />
            </linearGradient>
            <linearGradient id="toran-saffron" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF9E44" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="mango-leaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#14532D" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1400" height="7" fill="#9F1239" />
          <rect x="0" y="7" width="1400" height="2.5" fill="#C89A45" />

          {loops.map((idx) => {
            const x0 = idx * 100;
            const xMid = x0 + 50;
            const x1 = x0 + 100;
            return (
              <g key={idx}>
                <path
                  d={`M${x0 + 18} 9 C${x0 + 10} 25, ${x0 + 16} 35, ${x0 + 22} 41 C${x0 + 28} 35, ${x0 + 30} 23, ${x0 + 22} 9 Z`}
                  fill="url(#mango-leaf)"
                  opacity="0.9"
                />
                <path
                  d={`M${x0 + 78} 9 C${x0 + 70} 25, ${x0 + 76} 35, ${x0 + 82} 41 C${x0 + 88} 35, ${x0 + 90} 23, ${x0 + 82} 9 Z`}
                  fill="url(#mango-leaf)"
                  opacity="0.9"
                />

                <path
                  d={`M${x0} 10 Q${xMid} 52 ${x1} 10`}
                  stroke="#F4B942"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${x0} 10 Q${xMid} 52 ${x1} 10`}
                  stroke="#FFF8EC"
                  strokeWidth="1.8"
                  strokeDasharray="3 7"
                  strokeLinecap="round"
                  fill="none"
                />

                <circle cx={x0 + 18} cy="20" r="5.5" fill="url(#toran-saffron)" />
                <circle cx={x0 + 34} cy="28" r="6" fill="url(#toran-gold)" />
                <circle cx={xMid} cy="32" r="7" fill="url(#toran-saffron)" />
                <circle cx={xMid} cy="32" r="2.5" fill="#FFF8EC" />
                <circle cx={x0 + 66} cy="28" r="6" fill="url(#toran-gold)" />
                <circle cx={x0 + 82} cy="20" r="5.5" fill="url(#toran-saffron)" />

                <g className="animate-toran-sway" style={{ transformOrigin: `${xMid}px 35px` }}>
                  <line x1={xMid} y1="37" x2={xMid} y2="54" stroke="#C89A45" strokeWidth="1.5" />
                  <circle cx={xMid} cy="44" r="3" fill="#FFF8EC" />
                  <circle cx={xMid} cy="50" r="3.4" fill="#D92658" />
                  <path
                    d={`M${xMid - 4} 60 L${xMid + 4} 60 L${xMid + 2} 54 L${xMid - 2} 54 Z`}
                    fill="#F4B942"
                  />
                </g>

                <circle cx={x0} cy="12" r="6.5" fill="#D92658" />
                <circle cx={x0} cy="12" r="2.6" fill="#F8E3A3" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function MandalaDivider({ label }) {
  return (
    <div className="flex items-center justify-center gap-4 px-4 my-2" aria-hidden="true">
      <div className="h-px flex-1 max-w-[150px] bg-gradient-to-r from-transparent to-[#C89A45]/45" />
      <div className="flex items-center gap-2.5 text-[#C89A45]">
        <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none">
          <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />
          <path
            d="M18 4 L21 15 L32 18 L21 21 L18 32 L15 21 L4 18 L15 15 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="18" cy="18" r="2.8" fill="#D92658" />
        </svg>
        {label && (
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F4B942]">
            {label}
          </span>
        )}
      </div>
      <div className="h-px flex-1 max-w-[150px] bg-gradient-to-l from-transparent to-[#C89A45]/45" />
    </div>
  );
}
