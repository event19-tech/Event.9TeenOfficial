import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4B942] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to EVENT.9TEEN</span>
      </Link>

      <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FFF8EC]">
        Terms &amp; Conditions
      </h1>

      <div className="space-y-4 text-sm text-[#CBD5F0] leading-relaxed">
        <p>
          Submitting an inquiry on the EVENT.9TEEN website initiates a consultation request and does not constitute a confirmed booking or fixed quotation.
        </p>
        <p>
          Event availability, custom decor concepts, vendor coordination, and pricing are confirmed directly with our team after reviewing your venue, date, and celebration requirements.
        </p>
        <p>
          Visual concepts shown in the Our Aesthetic section represent curated inspiration and styling directions. Final setups are tailored to your chosen venue and agreed scope.
        </p>
      </div>
    </div>
  );
}
