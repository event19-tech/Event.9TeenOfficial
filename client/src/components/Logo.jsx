import React from "react";
import { Link } from "react-router-dom";

export default function Logo({ compact = false }) {
  return (
    <Link
      to="/#top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B942] rounded-xl"
      aria-label="EVENT.9TEEN — Make Every Moment Count"
    >
      <div className="relative flex items-center justify-center w-11 h-9 sm:w-14 sm:h-11 rounded-xl border border-[#C89A45]/50 bg-[#080F29] overflow-hidden shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0">
        <img
          src="/images/event9teen-logo.png"
          alt="EVENT.9TEEN Logo"
          className="w-full h-full object-cover object-center scale-110"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-sm sm:text-lg font-extrabold tracking-tight text-[#FFF8EC]">
          EVENT<span className="text-[#F4B942]">.</span>9TEEN
        </span>
        {!compact && (
          <span className="hidden min-[380px]:block whitespace-nowrap text-[8.5px] sm:text-[11px] font-medium tracking-[0.06em] sm:tracking-[0.15em] uppercase text-[#CBD5F0]/85 mt-0.5">
            Make Every Moment Count.
          </span>
        )}
      </div>
    </Link>
  );
}
