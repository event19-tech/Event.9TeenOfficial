import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, MapPin, CheckCircle2, Send, AlertCircle } from "lucide-react";
import { ALL_EVENTS } from "../data/eventsData";
import { BRAND, buildWhatsAppUrl, validateIndianPhone } from "../utils/whatsapp";
import { MandalaDivider } from "../components/IndianToran";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { EASE_LUXURY } from "../animations/motionSystem";

export default function CelebrationBriefForm({ selectedEvent }) {
  const startedAtRef = useRef(Date.now());
  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: selectedEvent || ALL_EVENTS[0],
    eventDate: "",
    guests: "50-150",
    city: "",
    notes: "",
    website: "", // Honeypot
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (selectedEvent) {
      setForm((prev) => ({
        ...prev,
        eventType: ALL_EVENTS.includes(selectedEvent) ? selectedEvent : prev.eventType,
        notes:
          !ALL_EVENTS.includes(selectedEvent) && selectedEvent
            ? `Custom occasion: ${selectedEvent}`
            : prev.notes,
      }));
      setSubmitted(null);
    }
  }, [selectedEvent]);

  const liveWaUrl = buildWhatsAppUrl(
    [
      "Namaste EVENT.9TEEN! I'd like to discuss an upcoming celebration.",
      form.name ? `*Name:* ${form.name.trim()}` : null,
      form.phone ? `*Phone:* ${form.phone.trim()}` : null,
      `*Celebration:* ${form.eventType}`,
      form.eventDate ? `*Preferred Date:* ${form.eventDate}` : null,
      form.guests ? `*Guests:* ${form.guests}` : null,
      form.city ? `*City / Venue:* ${form.city.trim()}` : null,
      form.notes ? `*Notes:* ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );

  function validateClient() {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!validateIndianPhone(form.phone)) {
      nextErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!form.eventType) {
      nextErrors.eventType = "Please choose a celebration type.";
    }
    if (form.eventDate) {
      const chosen = new Date(`${form.eventDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        nextErrors.eventDate = "Please select today or an upcoming date.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting || submitted) return;
    setServerError("");

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          _startedAt: startedAtRef.current,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit your brief right now.");
      }
      setSubmitted(data);
    } catch (err) {
      setServerError(err.message || "Unable to reach the server. You can send your brief directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="planner" className="py-12 sm:py-20">
      <MandalaDivider label="Instant Celebration Brief" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl border border-[#C89A45]/45 bg-gradient-to-b from-[#132258] to-[#0B1538] p-6 sm:p-9 lg:p-11 ornate-double-frame overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C89A45] mb-2">
              Plan Your Event
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FFF8EC]">
              Let&apos;s Create Something Unforgettable.
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5F0] mt-2">
              Tell us a little about your celebration. Our team can connect with you to discuss your vision.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            {/* Honeypot field hidden from human users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="e9-website">Website</label>
              <input
                id="e9-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="e9-name" className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  Full Name <span className="text-[#FF8A1E]">*</span>
                </label>
                <input
                  id="e9-name"
                  type="text"
                  required
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: "" });
                  }}
                  placeholder="e.g. Aarav & Priya"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] placeholder:text-[#CBD5F0]/55 focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="e9-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  Phone Number <span className="text-[#FF8A1E]">*</span>
                </label>
                <input
                  id="e9-phone"
                  type="tel"
                  required
                  maxLength={16}
                  value={form.phone}
                  onChange={(e) => {
                    setForm({ ...form, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: "" });
                  }}
                  placeholder="+91 98XXXXXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] placeholder:text-[#CBD5F0]/55 focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="e9-event" className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  Celebration Type <span className="text-[#FF8A1E]">*</span>
                </label>
                <select
                  id="e9-event"
                  value={form.eventType}
                  onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                >
                  {ALL_EVENTS.map((ev) => (
                    <option key={ev} value={ev} className="bg-[#080F29] text-[#FFF8EC]">
                      {ev}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="e9-date" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#F4B942]" />
                  <span>Preferred Event Date</span>
                </label>
                <input
                  id="e9-date"
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => {
                    setForm({ ...form, eventDate: e.target.value });
                    if (errors.eventDate) setErrors({ ...errors, eventDate: "" });
                  }}
                  aria-invalid={Boolean(errors.eventDate)}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                />
                {errors.eventDate && (
                  <p role="alert" className="mt-1 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.eventDate}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="e9-guests" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  <Users className="w-3.5 h-3.5 text-[#F4B942]" />
                  <span>Expected Guest Count</span>
                </label>
                <select
                  id="e9-guests"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                >
                  <option value="Intimate (2-25)" className="bg-[#080F29] text-[#FFF8EC]">Intimate (2–25 Guests)</option>
                  <option value="25-50" className="bg-[#080F29] text-[#FFF8EC]">25–50 Guests</option>
                  <option value="50-150" className="bg-[#080F29] text-[#FFF8EC]">50–150 Guests</option>
                  <option value="150-350" className="bg-[#080F29] text-[#FFF8EC]">150–350 Guests</option>
                  <option value="350+ Grand" className="bg-[#080F29] text-[#FFF8EC]">350+ Grand Celebration</option>
                </select>
              </div>

              <div>
                <label htmlFor="e9-city" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F4B942]" />
                  <span>City / Venue</span>
                </label>
                <input
                  id="e9-city"
                  type="text"
                  maxLength={80}
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Home, Terrace, Banquet, Resort..."
                  className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] placeholder:text-[#CBD5F0]/55 focus:outline-none focus:border-[#F4B942] min-h-[46px]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="e9-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5F0] mb-1.5">
                Additional Requirements
              </label>
              <textarea
                id="e9-notes"
                rows={3}
                maxLength={600}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Share your vision, floral preferences, colour mood, or special moments..."
                className="w-full px-4 py-3 rounded-xl border border-[#C89A45]/28 bg-[#182B66]/80 text-base sm:text-sm text-[#FFF8EC] placeholder:text-[#CBD5F0]/55 focus:outline-none focus:border-[#F4B942]"
              />
            </div>

            {serverError && (
              <div role="alert" className="p-3.5 rounded-xl border border-rose-400/40 bg-rose-950/40 text-xs sm:text-sm text-rose-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={liveWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm sm:text-base font-bold shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.98] min-h-[48px]"
                style={{
                  background: "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)",
                  color: "#080F29",
                }}
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Send Directly on WhatsApp</span>
              </a>

              <button
                type="submit"
                disabled={submitting || Boolean(submitted)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-[#C89A45]/45 bg-[#182B66] text-[#FFF8EC] hover:border-[#F4B942] transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed min-h-[48px]"
              >
                <Send className="w-4 h-4 text-[#F4B942]" />
                <span>
                  {submitted ? "Inquiry Saved" : submitting ? "Saving..." : "Save Inquiry"}
                </span>
              </button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_LUXURY }}
                  className="mt-4 p-4 sm:p-5 rounded-2xl border border-[#F4B942] bg-[#F4B942]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-[#FFF8EC]">
                        Inquiry Confirmed &mdash; Reference {submitted.referenceId}
                      </p>
                      <p className="text-xs text-[#CBD5F0] mt-0.5">
                        Continue on WhatsApp ({BRAND.phoneDisplay}) to discuss concepts and availability.
                      </p>
                    </div>
                  </div>
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #F4B942 0%, #C89A45 100%)",
                      color: "#080F29",
                    }}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
