"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import IntroVideo from "../components/IntroVideo";
import HeroSection from "../components/HeroSection";
import ScrollStory from "../components/ScrollStory";
import WhyChooseAmul from "../components/WhyChooseAmul";
import ProductDetails from "../components/ProductDetails";
import Nutrition from "../components/Nutrition";
import Reviews from "../components/Reviews";
import FeatureHighlights from "../components/FeatureHighlights";
import BrandStory from "../components/BrandStory";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  const [flavor, setFlavor] = useState<"chocolate" | "rose">("chocolate");
  const [showNavbar, setShowNavbar] = useState(false);
  const [introCompleted, setIntroCompleted] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-milk-white overflow-x-hidden flex flex-col">
      {/* Dynamic Navbar */}
      <div className={`transition-opacity duration-700 ${showNavbar ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <Navbar flavor={flavor} />
      </div>

      {/* Fullscreen Cinematic Intro Video overlay */}
      {!introCompleted && (
        <IntroVideo
          onComplete={() => {
            setIntroCompleted(true);
            setShowNavbar(true);
          }}
          showNavbar={setShowNavbar}
        />
      )}

      {/* Main Interactive Landing Page Sections */}
      <div
        className={`w-full transition-all duration-[1.2s] ease-out flex flex-col ${
          introCompleted
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8 pointer-events-none h-screen overflow-hidden"
        }`}
      >
        <HeroSection flavor={flavor} setFlavor={setFlavor} introCompleted={introCompleted} />
        <ScrollStory flavor={flavor} />
        <WhyChooseAmul flavor={flavor} />
        <ProductDetails flavor={flavor} setFlavor={setFlavor} />
        <Nutrition flavor={flavor} />
        <Reviews flavor={flavor} />
        <FeatureHighlights flavor={flavor} />
        <BrandStory flavor={flavor} />
        <FAQ flavor={flavor} />
        <CTA flavor={flavor} />
        <Footer flavor={flavor} />
      </div>
    </main>
  );
}

