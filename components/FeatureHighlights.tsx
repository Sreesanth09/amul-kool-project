"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Droplet, Cookie, Ban, Flame, Sparkles, Clock, ArrowRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeatureHighlightsProps {
  flavor: "chocolate" | "rose";
}

export default function FeatureHighlights({ flavor }: FeatureHighlightsProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const isChocolate = flavor === "chocolate";

  useEffect(() => {
    const triggerEl = triggerRef.current;
    const scrollEl = scrollRef.current;
    if (!triggerEl || !scrollEl) return;

    // Calculate translation distance
    const getScrollAmount = () => {
      const scrollWidth = scrollEl.offsetWidth;
      const windowWidth = window.innerWidth;
      return -(scrollWidth - windowWidth + 100); // Leave some margin at end
    };

    const scrollAmount = getScrollAmount();

    // GSAP Horizontal Scroll trigger
    const scrollTriggerInstance = gsap.to(scrollEl, {
      x: scrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: triggerEl,
        pin: true,
        scrub: 1.2,
        start: "top top",
        end: () => `+=${Math.abs(scrollAmount)}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      scrollTriggerInstance.scrollTrigger?.kill();
      scrollTriggerInstance.kill();
    };
  }, [flavor]);

  const features = [
    {
      icon: Droplet,
      title: "Fresh Milk Sourcing",
      desc: "Pure pasteurized milk gathered daily from clean dairy cooperatives. Rich in calcium and foundational nutrients.",
    },
    {
      icon: Cookie,
      title: isChocolate ? "Velvet Cocoa" : "Royal Rose",
      desc: isChocolate
        ? "Deep, gourmet chocolate infusion that coats the palate with a smooth cocoa flavor."
        : "Traditional fragrant rose petal extract that delivers a clean, cooling, aromatic escape.",
    },
    {
      icon: Ban,
      title: "Zero Refined Sugar",
      desc: "Clever sugar alternative blend with zero glycemic impact. Tastes naturally sweet, stays entirely healthy.",
    },
    {
      icon: Flame,
      title: "Essential Proteins",
      desc: "Contains 3.1g of premium dairy protein per bottle. Nourishes muscles and keeps you energetic all day.",
    },
    {
      icon: Sparkles,
      title: "Instant Refreshment",
      desc: "No mixing, no preparation. Designed to serve chilled, straight from bottle to sip in seconds.",
    },
    {
      icon: Clock,
      title: "Aseptic Shelf Stable",
      desc: "Packaged using advanced UHT technology. No refrigeration needed until the security seal is opened.",
    },
  ];

  const panelBg = isChocolate ? "bg-[#2D1A10]" : "bg-[#420A12]";
  const cardBg = "bg-white/10 border-white/10 text-milk-white shadow-xl";
  const hoverBorderColor = isChocolate ? "hover:border-[#E6C594]/50" : "hover:border-rose-medium/50";
  const iconTheme = isChocolate ? "bg-[#E6C594] text-chocolate-dark" : "bg-rose-light text-rose-dark";

  return (
    <div ref={triggerRef} className="relative w-full overflow-hidden">
      {/* Sticky full screen section */}
      <div
        className={`w-full h-screen relative flex items-center transition-colors duration-1000 overflow-hidden ${panelBg}`}
      >
        {/* Volumetric background lights */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-white/5 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-white/5 blur-[120px] pointer-events-none" />

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex items-center gap-10 px-8 md:px-24 py-10 w-max relative z-10"
        >
          {/* Welcome Card */}
          <div className="w-[320px] md:w-[450px] text-left flex flex-col justify-center pr-10">
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
              Feature Highlights
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight text-milk-white mb-6">
              The Gold Standard of Dairy
            </h2>
            <p className="font-sans text-sm md:text-base text-milk-white/70 leading-relaxed mb-6">
              Scroll down to watch our product features glide. Each card represents Amul's commitment to quality, health, and premium taste.
            </p>
            <div className="flex items-center gap-2 text-milk-white/40 text-xs font-bold tracking-widest uppercase">
              <span>Scroll to navigate</span>
              <ArrowRight className="w-4 h-4 animate-pulse" />
            </div>
          </div>

          {/* Cards */}
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className={`w-[280px] h-[380px] md:w-[350px] md:h-[450px] rounded-[32px] p-8 md:p-10 flex flex-col justify-between text-left backdrop-blur-md border ${cardBg} ${hoverBorderColor} transition-all duration-300 group`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${iconTheme}`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div>
                  <span className="text-[10px] tracking-widest text-milk-white/40 font-bold uppercase mb-2 block">
                    Highlight 0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-milk-white mb-4 group-hover:translate-x-1 transition-transform">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-milk-white/75 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                {/* Card footer details */}
                <div className="flex items-center justify-between text-[10px] text-milk-white/30 tracking-widest font-bold uppercase border-t border-white/5 pt-4">
                  <span>Amul Kool</span>
                  <span>100% Quality</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
