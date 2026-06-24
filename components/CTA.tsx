"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, HelpCircle } from "lucide-react";

interface CTAProps {
  flavor: "chocolate" | "rose";
}

export default function CTA({ flavor }: CTAProps) {
  const isChocolate = flavor === "chocolate";

  // Dynamic Stylings
  const bgTheme = isChocolate
    ? "bg-gradient-to-tr from-[#2D1A10] via-[#1F1009] to-[#0A0301]"
    : "bg-gradient-to-tr from-[#4A0811] via-[#2D0308] to-[#120002]";
  
  const textTheme = "text-milk-white";
  const btnBg = isChocolate ? "bg-[#E6C594] text-chocolate-dark hover:bg-[#D5B382]" : "bg-rose-medium text-milk-white hover:bg-rose-dark";
  const splashColor = isChocolate ? "bg-chocolate-medium" : "bg-rose-medium";

  // Confetti triggering on Purchase Click (Premium microinteraction)
  const triggerPurchase = () => {
    import("canvas-confetti").then((confetti) => {
      confetti.default({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: isChocolate ? ["#4A2A1B", "#E6C594", "#FFF8F1"] : ["#A83344", "#D15B70", "#FFF0F2"],
      });
    }).catch(err => {
      console.log("Confetti script loading failed", err);
    });
  };

  return (
    <section
      id="cta"
      className={`py-32 px-6 md:px-12 ${bgTheme} overflow-hidden relative select-none`}
    >
      {/* Dynamic volumetric lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-white/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Splash backplate */}
        <div className={`absolute w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full filter blur-[70px] opacity-20 pointer-events-none z-0 ${splashColor}`} />

        {/* Floating Bottle */}
        <div className="w-[120px] h-[240px] md:w-[180px] md:h-[360px] relative z-10 animate-float mb-12 drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
          <Image
            src={isChocolate ? "/bottle-chocolate.png" : "/bottle-rose.png"}
            alt="Amul Kool CTA Showcase"
            fill
            sizes="(max-width: 768px) 120px, 180px"
            className="object-contain"
          />
        </div>

        {/* Content */}
        <span className="text-xs uppercase tracking-[0.4em] font-extrabold text-amul-red mb-4 block">
          Ready for Luxury?
        </span>
        
        <h2 className="font-display text-4xl md:text-7xl font-black tracking-tight text-milk-white mb-6">
          Taste the Difference.
        </h2>
        
        <p className="font-sans text-sm md:text-base text-milk-white/70 max-w-lg leading-relaxed mb-12">
          Indulge in a premium, sugar-free dairy beverage crafted with generations of trust. Elevate your everyday refreshment.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 relative z-20">
          <button
            onClick={triggerPurchase}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-widest transition-all duration-300 active:scale-95 shadow-lg shadow-black/20 ${btnBg}`}
          >
            <ShoppingBag className="w-4 h-4" />
            BUY NOW
          </button>
          
          <button
            onClick={() => {
              const element = document.getElementById("faq");
              if (element) (window as any).lenis?.scrollTo(element);
            }}
            className="flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-widest text-milk-white border border-white/20 hover:bg-white/10 transition-all duration-300 active:scale-95"
          >
            <HelpCircle className="w-4 h-4" />
            LEARN MORE
          </button>
        </div>

      </div>
    </section>
  );
}
