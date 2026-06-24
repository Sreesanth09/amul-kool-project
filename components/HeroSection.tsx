"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  flavor: "chocolate" | "rose";
  setFlavor: (flavor: "chocolate" | "rose") => void;
  introCompleted: boolean;
}

export default function HeroSection({ flavor, setFlavor, introCompleted }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [layoutMode, setLayoutMode] = useState<"fullscreen" | "split">("fullscreen");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle Parallax Mouse Movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized positions (-0.5 to 0.5)
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Trigger Layout Transition from Fullscreen to Split after Cinematic completes
  useEffect(() => {
    if (introCompleted) {
      const timer = setTimeout(() => {
        setLayoutMode("split");
      }, 2500); // 2.5 seconds of fullscreen branding before split
      return () => clearTimeout(timer);
    }
  }, [introCompleted]);

  const isChocolate = flavor === "chocolate";
  const isSplit = layoutMode === "split";

  // Interpolated Parallax Offsets (Only activate subtle motion in split card)
  const parallaxStyle = isSplit
    ? {
        x: mousePos.x * 20,
        y: mousePos.y * 20,
      }
    : { x: 0, y: 0 };

  // Text Color transitions
  const textTitleColor = isSplit
    ? (isChocolate ? "text-chocolate-dark" : "text-rose-dark")
    : "text-milk-white";
  
  const textSubColor = isSplit
    ? "text-chocolate-dark/80"
    : "text-milk-white/95";

  // Section Background Color transitions
  const bgClass = isSplit
    ? (isChocolate ? "bg-cream/50" : "bg-rose-light/50")
    : (isChocolate ? "bg-[#2A160F]" : "bg-[#5C141F]");

  return (
    <section
      id="home"
      ref={containerRef}
      className={`relative min-h-screen w-full flex items-center justify-center overflow-hidden transition-colors duration-1000 ${bgClass} pt-20`}
    >
      {/* Volumetric Lights (Slowly fades in during split mode to add depth) */}
      <div className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px] pointer-events-none transition-opacity duration-[2s] ${
        isSplit ? "opacity-100" : "opacity-0"
      }`} />
      <div className={`absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[150px] pointer-events-none transition-all duration-[2s] ${
        isSplit ? "opacity-100" : "opacity-0"
      } ${isChocolate ? "bg-chocolate-light/10" : "bg-rose-medium/10"}`} />

      {/* Hero Content Wrapper */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative z-20 flex flex-col lg:flex-row items-center justify-between min-h-[75vh] lg:min-h-0">
        
        {/* Left Side: Copy Details */}
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          className={`flex flex-col z-20 w-full ${
            isSplit 
              ? "lg:w-[45%] text-left items-start pt-[44vh] lg:pt-0" 
              : "w-full text-center items-center max-w-4xl mx-auto"
          }`}
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 mb-6 select-none">
            <span className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border border-white/20 glass-panel-dark text-milk-white`}>
              {isChocolate ? "Guilt-free Indulgence" : "Elegantly Fragrant"}
            </span>
            <span className="w-2 h-2 rounded-full bg-amul-red animate-ping" />
          </div>

          {/* Headline */}
          <h2 className={`font-display text-4xl sm:text-5xl md:text-7xl font-black leading-none tracking-tight mb-6 transition-colors duration-[1.2s] ${textTitleColor} ${
            !isSplit ? "drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]" : ""
          }`}>
            Refreshment <br />
            <span className={`transition-colors duration-[1.2s] ${
              isSplit 
                ? (isChocolate ? "text-chocolate-medium font-black" : "text-rose-medium font-black") 
                : (isChocolate ? "text-[#E6C594]" : "text-rose-light")
            }`}>
              That Speaks
            </span> <br />
            Luxury.
          </h2>

          {/* Subheadline Points */}
          <div className={`space-y-3 font-sans text-sm sm:text-base md:text-lg mb-10 transition-colors duration-[1.2s] ${textSubColor} ${
            !isSplit ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]" : ""
          }`}>
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amul-red" />
              Crafted with the goodness of Amul milk.
            </p>
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amul-red" />
              {isChocolate ? "Rich chocolate indulgence." : "Delicate rose petal notes."}
            </p>
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amul-red" />
              No sugar added.
            </p>
            <p className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-amul-red" />
              Pure satisfaction in every sip.
            </p>
          </div>

          {/* Hero Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const element = document.getElementById("product");
                if (element) (window as any).lenis?.scrollTo(element);
              }}
              className={`group flex items-center gap-2 px-8 py-4 rounded-full text-xs md:text-sm font-semibold tracking-widest transition-all duration-300 active:scale-95 shadow-lg shadow-black/5 hover:shadow-xl ${
                isSplit 
                  ? "bg-chocolate-dark text-milk-white hover:bg-chocolate-medium" 
                  : "bg-milk-white text-chocolate-dark hover:bg-[#FAF0E6]"
              }`}
            >
              EXPLORE PRODUCT
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("brand-story");
                if (element) (window as any).lenis?.scrollTo(element);
              }}
              className={`flex items-center gap-2 px-8 py-4 rounded-full text-xs md:text-sm font-semibold tracking-widest transition-all duration-300 active:scale-95 ${
                isSplit 
                  ? "text-chocolate-dark border border-chocolate-dark/20 hover:bg-chocolate-dark/5" 
                  : "text-milk-white border border-white/20 hover:bg-white/10"
              }`}
            >
              <Play className={`w-4 h-4 ${isSplit ? "fill-chocolate-dark" : "fill-white"}`} />
              WATCH STORY
            </button>
          </div>

          {/* Flavor Interactive Switcher */}
          <div className={`mt-14 flex items-center gap-4 border-t transition-all duration-1000 pt-6 ${
            isSplit ? "opacity-100 border-chocolate-dark/10" : "opacity-0 pointer-events-none border-transparent"
          }`}>
            <span className="text-xs uppercase tracking-widest text-chocolate-dark/50 font-bold">Select Blend:</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setFlavor("chocolate")}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-widest transition-all duration-300 active:scale-95 ${
                  isChocolate
                    ? "bg-chocolate-dark text-milk-white font-extrabold shadow-md scale-105"
                    : "text-chocolate-dark/60 hover:text-chocolate-dark border border-chocolate-dark/10"
                }`}
              >
                CHOCOLATE
              </button>
              <button
                onClick={() => setFlavor("rose")}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-widest transition-all duration-300 active:scale-95 ${
                  !isChocolate
                    ? "bg-rose-dark text-milk-white font-extrabold shadow-md scale-105"
                    : "text-rose-dark/60 hover:text-rose-dark border border-rose-dark/10"
                }`}
              >
                ROSE
              </button>
            </div>
          </div>
        </motion.div>

        {/* Dummy spacer for layout grids on desktop */}
        {isSplit && <div className="hidden lg:block lg:w-[50%]" />}
      </div>

      {/* Fullscreen morphing background image (moves to a right card when layout is split) */}
      <motion.div
        layout
        style={parallaxStyle}
        transition={{ type: "spring", stiffness: 60, damping: 15 }}
        className={`absolute overflow-hidden ${
          isSplit
            ? "top-[12vh] right-6 lg:right-12 w-[90%] lg:w-[48%] h-[38vh] lg:h-[76vh] rounded-[32px] shadow-2xl z-10 border border-white/20"
            : "top-0 left-0 w-full h-full rounded-none z-10 opacity-100"
        }`}
      >
        <Image
          src={isChocolate ? "/bottle-chocolate.png" : "/bottle-rose.png"}
          alt={isChocolate ? "Amul Kool Chocolate Background" : "Amul Kool Rose Background"}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Dark Shader Mask (Only visible in fullscreen layout mode to secure typography visibility) */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-[1.5s] ${
            isSplit ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />
      </motion.div>

      {/* Down Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 select-none pointer-events-none z-20 transition-opacity duration-1000 ${
        isSplit ? "opacity-100" : "opacity-0"
      }`}>
        <span className="text-[10px] tracking-[0.3em] font-semibold text-chocolate-dark/40 uppercase">Explore the Craft</span>
        <div className="w-[1.5px] h-10 bg-chocolate-dark/25 rounded-full overflow-hidden">
          <div className="w-full h-1/2 bg-chocolate-dark rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
