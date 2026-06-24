"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger client-side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollStoryProps {
  flavor: "chocolate" | "rose";
}

export default function ScrollStory({ flavor }: ScrollStoryProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const bgOverlayRef = useRef<HTMLDivElement>(null);
  
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  const isChocolate = flavor === "chocolate";

  useEffect(() => {
    const triggerEl = triggerRef.current;
    const containerEl = containerRef.current;
    const bottleEl = bottleRef.current;
    const splashEl = splashRef.current;
    const bgOverlayEl = bgOverlayRef.current;
    
    const t1 = text1Ref.current;
    const t2 = text2Ref.current;
    const t3 = text3Ref.current;

    if (!triggerEl || !containerEl || !bottleEl || !splashEl || !bgOverlayEl || !t1 || !t2 || !t3) return;

    // Reset initial styles for GSAP target safety
    gsap.set([t2, t3], { opacity: 0, y: 50 });
    gsap.set(t1, { opacity: 1, y: 0 });
    gsap.set(bottleEl, { scale: 0.8, rotation: 0, y: 0 });
    gsap.set(splashEl, { scale: 0.7, opacity: 0.3 });
    gsap.set(bgOverlayEl, { opacity: 0 });

    // GSAP ScrollTrigger timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start: "top top",
        end: "+=300%", // 3 viewports scroll duration
        scrub: 1.2,    // Smooth scrubbing
        pin: true,     // Pin the container
        invalidateOnRefresh: true,
      },
    });

    // Step 1: Zoom bottle in, expand splash, fade text1 out, fade text2 in, change background slightly
    tl.to(bottleEl, {
      scale: 1.4,
      rotation: 45,
      y: -20,
      duration: 1,
    })
      .to(splashEl, {
        scale: 1.3,
        opacity: 0.6,
        duration: 1,
      }, "<")
      .to(bgOverlayEl, {
        opacity: 0.6, // Blend in darker background
        duration: 1,
      }, "<")
      .to(t1, {
        opacity: 0,
        y: -50,
        duration: 0.5,
      }, "<")
      .to(t2, {
        opacity: 1,
        y: 0,
        duration: 0.5,
      }, "-=0.3");

    // Step 2: Spin bottle further, scale down to expose details, fade text2 out, fade text3 in, shift background fully
    tl.to(bottleEl, {
      scale: 1.0,
      rotation: -15,
      y: 10,
      duration: 1,
    })
      .to(splashEl, {
        scale: 1.0,
        opacity: 0.4,
        duration: 1,
      }, "<")
      .to(bgOverlayEl, {
        opacity: 0.95, // Deepest color state
        duration: 1,
      }, "<")
      .to(t2, {
        opacity: 0,
        y: -50,
        duration: 0.5,
      }, "<")
      .to(t3, {
        opacity: 1,
        y: 0,
        duration: 0.5,
      }, "-=0.3");

    // Step 3: Subtle wrap up, return to normal orientation to exit smoothly
    tl.to(bottleEl, {
      scale: 0.9,
      rotation: 0,
      y: 0,
      duration: 0.5,
    });

    return () => {
      // Kill all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [flavor]);

  // Color mappings based on flavor
  const textTitleColor = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const bgOverlayClass = isChocolate ? "bg-chocolate-dark" : "bg-rose-dark";
  
  return (
    <div ref={triggerRef} className="relative w-full overflow-hidden">
      {/* Target sticky viewport */}
      <div
        ref={containerRef}
        className="w-full h-screen relative flex items-center justify-center bg-cream transition-colors duration-1000 overflow-hidden"
      >
        {/* Dynamic dark background layer that fades in as user scrolls */}
        <div
          ref={bgOverlayRef}
          className={`absolute inset-0 transition-colors duration-1000 opacity-0 z-0 ${bgOverlayClass}`}
        />

        {/* Liquid Splash backplate */}
        <div
          ref={splashRef}
          className={`absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full filter blur-[50px] pointer-events-none z-10 transition-colors duration-1000 ${
            isChocolate
              ? "bg-[#E6C594]/30"
              : "bg-rose-medium/20"
          }`}
        />

        {/* Dynamic Light Beam Overlay */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent blur-[4px] pointer-events-none z-10" />

        {/* Centered Graphics */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div
            ref={bottleRef}
            className="w-[160px] h-[320px] md:w-[240px] md:h-[480px] relative drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
          >
            <Image
              src={isChocolate ? "/bottle-chocolate.png" : "/bottle-rose.png"}
              alt="Floating Amul Kool Bottle"
              fill
              sizes="(max-width: 768px) 160px, 240px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Story Text Panels - Pin on Sides */}
        <div className="absolute inset-0 flex items-center justify-between pointer-events-none max-w-7xl mx-auto px-6 md:px-12 z-30">
          
          {/* Story Panel 1: Sourcing (Starts visible) */}
          <div ref={text1Ref} className="w-full md:w-[380px] text-left md:block">
            <span className="text-xs uppercase tracking-[0.3em] text-amul-red font-extrabold mb-3 block">
              01 / SOURCE
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-extrabold text-chocolate-dark tracking-tight mb-4">
              Purity Sourced from Indian Farms
            </h3>
            <p className="font-sans text-sm md:text-base text-chocolate-dark/80 leading-relaxed">
              Every bottle of Amul Kool begins at local dairy cooperatives. Sourced from millions of trusted farmers, ensuring pure premium quality at 100% farmer benefit.
            </p>
          </div>

          {/* Story Panel 2: Zero Sugar (Fades in on step 1) */}
          <div ref={text2Ref} className="w-full md:w-[420px] ml-auto text-right md:block">
            <span className="text-xs uppercase tracking-[0.3em] text-[#E6C594] font-extrabold mb-3 block">
              02 / HEALTH
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-extrabold text-milk-white tracking-tight mb-4">
              Zero Added Sugar. Full Indulgence.
            </h3>
            <p className="font-sans text-sm md:text-base text-milk-white/80 leading-relaxed">
              We replaced refined sugars with smart, guilt-free alternatives. Enjoy the thick, velvet-smooth texture of cocoa without any sugar crashes.
            </p>
          </div>

          {/* Story Panel 3: Temperature / Experience (Fades in on step 2) */}
          <div ref={text3Ref} className="w-full md:w-[400px] mr-auto text-left md:block">
            <span className="text-xs uppercase tracking-[0.3em] text-amul-red font-extrabold mb-3 block">
              03 / REFRESH
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-extrabold text-milk-white tracking-tight mb-4">
              Always Ready. Always Cool.
            </h3>
            <p className="font-sans text-sm md:text-base text-milk-white/80 leading-relaxed">
              Double-sealed for long-lasting freshness. Slide it in your bag, take it to the gym, or enjoy a lazy afternoon. Taste the luxury, anytime, anywhere.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
