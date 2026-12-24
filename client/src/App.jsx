import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import HeroSection from "./sections/HeroSection";
import CraftsmanshipStrip from "./sections/CraftsmanshipStrip";
import CelebrationVibes from "./sections/CelebrationVibes";
import CelebrationPortfolio from "./sections/CelebrationPortfolio";
import AestheticGallery from "./sections/AestheticGallery";
import ProcessTimeline from "./sections/ProcessTimeline";
import WhyEvent9Teen from "./sections/WhyEvent9Teen";
import CelebrationBriefForm from "./sections/CelebrationBriefForm";
import FaqSection from "./sections/FaqSection";
import Footer from "./sections/Footer";

const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const TermsPage = lazy(() => import("./components/TermsPage"));

function HomePage({ selectedEvent, onSelectEvent }) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }, 120);
    return () => clearTimeout(t);
  }, [hash]);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  function handleSelectEvent(evName) {
    onSelectEvent(evName);
    scrollTo("planner");
  }

  return (
    <>
      <HeroSection
        onPlanClick={() => scrollTo("planner")}
        onExploreClick={() => scrollTo("services")}
      />
      <CraftsmanshipStrip />
      <CelebrationVibes onPickVibe={handleSelectEvent} />
      <CelebrationPortfolio
        selectedEvent={selectedEvent}
        onSelectEvent={handleSelectEvent}
      />
      <AestheticGallery />
      <ProcessTimeline />
      <WhyEvent9Teen />
      <CelebrationBriefForm selectedEvent={selectedEvent} />
      <FaqSection />
    </>
  );
}

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState("");

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Preloader />
        <div className="min-h-[100dvh] flex flex-col pt-16 sm:pt-[72px]">
          <Navbar />
          <main className="flex-1">
            <Suspense
              fallback={
                <div className="py-24 text-center text-sm text-[#CBD5F0]">Loading...</div>
              }
            >
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      selectedEvent={selectedEvent}
                      onSelectEvent={setSelectedEvent}
                    />
                  }
                />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route
                  path="*"
                  element={
                    <HomePage
                      selectedEvent={selectedEvent}
                      onSelectEvent={setSelectedEvent}
                    />
                  }
                />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
