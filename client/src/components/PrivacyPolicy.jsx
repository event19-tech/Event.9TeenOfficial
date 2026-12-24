import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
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
        Privacy Policy
      </h1>

      <div className="space-y-4 text-sm text-[#CBD5F0] leading-relaxed">
        <p>
          EVENT.9TEEN respects your privacy. Information submitted through our Instant Celebration Brief (such as your name, phone number, event type, preferred date, guest count, venue, and notes) is used solely to respond to your event inquiry and coordinate your celebration.
        </p>
        <p>
          We do not sell, rent, or publicly expose your personal inquiry details. Submitted inquiry records are retained only for as long as necessary to coordinate your request and are periodically purged under our data retention policy.
        </p>
        <p>
          If you choose to message us directly on WhatsApp (+91 9054432257), your conversation is also governed by WhatsApp&apos;s privacy terms. To request removal of an inquiry record, contact us at +91 9054432257.
        </p>
      </div>
    </div>
  );
}
