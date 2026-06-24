"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Heart } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface NutritionProps {
  flavor: "chocolate" | "rose";
}

export default function Nutrition({ flavor }: NutritionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  const [stats, setStats] = useState({
    calories: 0,
    carbohydrates: 0,
    fat: 0,
    protein: 0,
    addedSugar: 0,
    saturatedFat: 0,
  });

  const isChocolate = flavor === "chocolate";

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    // Reset stats to 0
    setStats({
      calories: 0,
      carbohydrates: 0,
      fat: 0,
      protein: 0,
      addedSugar: 0,
      saturatedFat: 0,
    });

    const countObj = {
      calories: 0,
      carbohydrates: 0,
      fat: 0,
      protein: 0,
      addedSugar: 0,
      saturatedFat: 0,
    };

    // GSAP ScrollTrigger trigger
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: sectionEl,
      start: "top 75%",
      onEnter: () => {
        // Animate numbers
        gsap.to(countObj, {
          calories: 84,
          carbohydrates: 10.8,
          fat: 3.2,
          protein: 3.1,
          addedSugar: 0,
          saturatedFat: 2.1,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            setStats({
              calories: Math.round(countObj.calories),
              carbohydrates: Number(countObj.carbohydrates.toFixed(1)),
              fat: Number(countObj.fat.toFixed(1)),
              protein: Number(countObj.protein.toFixed(1)),
              addedSugar: Number(countObj.addedSugar.toFixed(1)),
              saturatedFat: Number(countObj.saturatedFat.toFixed(1)),
            });
          },
        });

        // Animate horizontal bars
        gsap.to(".nutrition-bar", {
          width: (index, target: HTMLElement) => target.getAttribute("data-width") || "0%",
          duration: 1.8,
          ease: "power2.out",
          stagger: 0.08,
        });
      },
    });

    return () => {
      scrollTriggerInstance.kill();
    };
  }, [flavor]);

  // Nutritional charts data
  const charts = [
    { label: "Calories", value: stats.calories, suffix: " kcal", targetWidth: "70%" },
    { label: "Carbohydrates", value: stats.carbohydrates, suffix: "g", targetWidth: "55%" },
    { label: "Protein", value: stats.protein, suffix: "g", targetWidth: "60%" },
    { label: "Fat", value: stats.fat, suffix: "g", targetWidth: "35%" },
    { label: "Added Sugar", value: stats.addedSugar, suffix: "g", targetWidth: "0%" },
    { label: "Saturated Fat", value: stats.saturatedFat, suffix: "g", targetWidth: "25%" },
  ];

  const textTheme = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const borderTheme = isChocolate ? "border-chocolate-dark/10" : "border-rose-dark/10";
  const barColor = isChocolate ? "bg-[#E6C594]" : "bg-rose-medium";
  const panelBg = isChocolate ? "glass-panel-dark text-milk-white" : "bg-rose-dark text-milk-white";

  return (
    <section
      id="nutrition"
      ref={sectionRef}
      className="py-28 px-6 md:px-12 bg-cream/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
            Nutritional Facts
          </span>
          <h2 className={`font-display text-4xl md:text-6xl font-black tracking-tight ${textTheme} mb-6`}>
            Premium Formulation
          </h2>
          <p className="font-sans text-base md:text-lg text-chocolate-dark/75 leading-relaxed">
            Crafted for health-conscious individuals who value rich flavor. Savor the clean goodness of real milk with absolutely zero sugar compromises.
          </p>
        </div>

        {/* Nutrition Glass Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Luxury Editorial Label Panel */}
          <div className={`lg:col-span-5 rounded-[32px] p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden ${panelBg}`}>
            {/* Design Accents */}
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 blur-[50px]" />
            
            <div className="relative z-10 w-full">
              <div className="flex justify-between items-center border-b border-white/20 pb-6 mb-6">
                <span className="font-display text-2xl font-black tracking-wider">NUTRITION FACTS</span>
                <Heart className="w-6 h-6 text-amul-red fill-current" />
              </div>

              {/* Servings */}
              <div className="text-xs text-white/60 tracking-wider font-semibold uppercase mb-8">
                Serving Size: 1 Bottle (200ml)
              </div>

              {/* Details table */}
              <div className="space-y-4 font-sans border-b border-white/20 pb-8 mb-8">
                {charts.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm md:text-base border-b border-white/10 pb-2">
                    <span className="text-white/80 font-medium">{item.label}</span>
                    <span className="font-bold text-white text-lg">
                      {item.value}
                      <span className="text-xs font-normal text-white/70 ml-1">{item.suffix}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel border-white/10 p-5 rounded-2xl flex items-center gap-3 relative z-10">
              <Sparkles className="w-5 h-5 text-[#E6C594] shrink-0" />
              <p className="text-xs text-white/75 font-medium leading-relaxed text-left">
                * Percent Daily Values are based on a 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
              </p>
            </div>
          </div>

          {/* Right: Interactive Horizontal Chart Panel */}
          <div className="lg:col-span-7 flex flex-col justify-center rounded-[32px] bg-white/40 border border-chocolate-dark/5 backdrop-blur-md p-8 md:p-12 shadow-md">
            <h3 className={`font-display text-2xl font-bold tracking-tight ${textTheme} mb-8 text-left`}>
              Interactive Chart Analysis
            </h3>

            {/* Horizontal Bars */}
            <div ref={barsRef} className="space-y-6 font-sans">
              {charts.map((chart, idx) => (
                <div key={idx} className="flex flex-col text-left">
                  <div className="flex justify-between items-center text-sm font-semibold mb-2">
                    <span className="text-chocolate-dark/80">{chart.label}</span>
                    <span className={`font-bold ${textTheme}`}>
                      {chart.value}
                      <span className="text-xs font-normal text-chocolate-dark/50 ml-0.5">{chart.suffix}</span>
                    </span>
                  </div>
                  
                  {/* Bar Background Container */}
                  <div className="h-3 w-full bg-chocolate-dark/5 rounded-full overflow-hidden border border-white">
                    <div
                      className={`nutrition-bar h-full rounded-full transition-all duration-300 ${barColor}`}
                      data-width={chart.targetWidth}
                      style={{ width: "0%" }} // Animated dynamically
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Summary notes */}
            <div className="mt-8 pt-6 border-t border-chocolate-dark/5 flex items-center justify-between text-xs text-chocolate-dark/50 font-semibold tracking-wider uppercase">
              <span>Sugar Free: Certified</span>
              <span>Proteins: 3.1g / Bottle</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
