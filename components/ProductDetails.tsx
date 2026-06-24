"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Sparkles, RefreshCw } from "lucide-react";

interface ProductDetailsProps {
  flavor: "chocolate" | "rose";
  setFlavor: (flavor: "chocolate" | "rose") => void;
}

export default function ProductDetails({ flavor, setFlavor }: ProductDetailsProps) {
  const [activeTab, setActiveTab] = useState<"about" | "ingredients" | "storage">("about");

  const isChocolate = flavor === "chocolate";

  // Data content
  const info = {
    chocolate: {
      tagline: "Rich Cocoa Indulgence",
      about: "Kool Sugar Free Chocolate Drink is a delightful, velvet-textured dairy beverage from Amul. Combining the premium goodness of pasteurized milk with rich, carefully sourced cocoa, it delivers an authentic chocolate taste with absolutely no added sugar. Pure luxury in every single sip.",
      ingredients: [
        { name: "Fresh Milk", desc: "Pure farm-sourced standardized milk" },
        { name: "Maltitol", desc: "A sugar-free smart sweetener derived from plant starches" },
        { name: "Milk Solids", desc: "Enhances texture and creaminess naturally" },
        { name: "Added Flavours", desc: "Premium chocolate and vanilla extracts" },
      ],
      storage: [
        "Store in a cool, dry place away from direct sunlight.",
        "No refrigeration is required prior to opening.",
        "Serve chilled for the ultimate refreshing luxury experience.",
        "Refrigerate immediately after opening and consume within 24 hours.",
      ],
    },
    rose: {
      tagline: "Elegant Floral Refreshment",
      about: "Kool Sugar Free Rose Drink blends the cooling, fragrant notes of real rose petal extracts with Amul's premium double-toned milk. Formulated to provide an aromatic, smooth, and refreshing escape without the calorie burden of refined sugars. It is an editorial-grade dairy masterpiece.",
      ingredients: [
        { name: "Standardized Milk", desc: "Nutrient-rich, premium pasteurized milk" },
        { name: "Maltitol", desc: "Plant-derived sugar substitute with low glycemic impact" },
        { name: "Milk Solids", desc: "Gives a rich, satisfying body to the drink" },
        { name: "Rose Flavor Extracts", desc: "Aromatic food-grade essence of red rose petals" },
      ],
      storage: [
        "Store in a cool, dry, and clean environment.",
        "Shake well before opening to blend the rich milk solids.",
        "Tastes best when served ice-cold.",
        "Refrigerate once opened and finish within 24 hours.",
      ],
    },
  };

  const activeContent = info[flavor];

  // Stylings
  const textTheme = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const borderTheme = isChocolate ? "border-chocolate-dark/10" : "border-rose-dark/10";
  const accentText = isChocolate ? "text-chocolate-medium" : "text-rose-medium";
  const activeTabBg = isChocolate ? "bg-chocolate-dark text-milk-white" : "bg-rose-dark text-milk-white";
  
  return (
    <section
      id="product"
      className="py-28 px-6 md:px-12 bg-milk-white overflow-hidden border-t border-chocolate-dark/5"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Product Showcase */}
        <div className="relative flex justify-center items-center h-[500px] md:h-[600px] rounded-[32px] bg-gradient-to-tr from-cream/50 via-milk-white to-cream/20 border border-chocolate-dark/5 overflow-hidden group shadow-inner">
          {/* Spotlight Background */}
          <div className={`absolute w-[300px] h-[300px] rounded-full filter blur-[60px] opacity-30 transition-all duration-[1s] ${
            isChocolate ? "bg-chocolate-medium" : "bg-rose-medium"
          }`} />

          {/* Texture Overlay */}
          <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />

          {/* Floating bottle container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={flavor}
              initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85, rotate: 5 }}
              transition={{ type: "spring", stiffness: 100, damping: 18 }}
              className="w-[180px] h-[360px] md:w-[240px] md:h-[480px] relative z-10 drop-shadow-[0_20px_45px_rgba(0,0,0,0.18)] animate-float"
            >
              <Image
                src={isChocolate ? "/bottle-chocolate.png" : "/bottle-rose.png"}
                alt="Amul Kool Bottle Detail"
                fill
                sizes="(max-width: 768px) 180px, 240px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>

          {/* Interactive Flavor Switcher floating button */}
          <div className="absolute bottom-6 flex items-center gap-3 bg-milk-white/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-chocolate-dark/5 shadow-sm z-20">
            <button
              onClick={() => setFlavor(isChocolate ? "rose" : "chocolate")}
              className={`p-2 rounded-full bg-chocolate-dark text-milk-white hover:bg-chocolate-medium transition-all duration-300 active:scale-95 flex items-center justify-center`}
              title="Switch Flavor"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
            </button>
            <span className="text-xs font-bold uppercase tracking-widest text-chocolate-dark select-none">
              Flavor: {flavor}
            </span>
          </div>

          {/* Glass labels */}
          <div className="absolute top-6 left-6 glass-panel px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest text-chocolate-dark z-20">
            <Sparkles className="w-4 h-4 text-amul-red" />
            100% Smart Sweetened
          </div>
        </div>

        {/* Right Side: Product Details info */}
        <div className="flex flex-col text-left">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-3 block">
            Product Profile
          </span>
          <h2 className={`font-display text-4xl md:text-5xl font-black tracking-tight ${textTheme} mb-4`}>
            {flavor === "chocolate" ? "Amul Kool Chocolate" : "Amul Kool Rose"}
          </h2>
          <p className={`font-display text-lg font-medium tracking-wide ${accentText} mb-8`}>
            {activeContent.tagline}
          </p>

          {/* Premium Navigation Tabs */}
          <div className="flex border-b border-chocolate-dark/10 mb-8 font-sans font-semibold text-sm">
            {(["about", "ingredients", "storage"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-6 relative capitalize tracking-widest transition-all duration-300 ${
                  activeTab === tab
                    ? `${textTheme} font-bold`
                    : "text-chocolate-dark/40 hover:text-chocolate-dark/80"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className={`absolute bottom-0 left-0 right-0 h-[2.5px] ${
                      isChocolate ? "bg-[#E6C594]" : "bg-rose-medium"
                    }`}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="min-h-[220px] font-sans">
            <AnimatePresence mode="wait">
              {activeTab === "about" && (
                <motion.div
                  key="about"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-base text-chocolate-dark/80 leading-relaxed mb-6">
                    {activeContent.about}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-panel p-4 rounded-2xl border-chocolate-dark/5 flex flex-col">
                      <span className="text-xs uppercase text-chocolate-dark/50 tracking-wider font-semibold mb-1">Sweetener</span>
                      <span className={`text-sm font-bold ${textTheme}`}>Plant Maltitol</span>
                    </div>
                    <div className="glass-panel p-4 rounded-2xl border-chocolate-dark/5 flex flex-col">
                      <span className="text-xs uppercase text-chocolate-dark/50 tracking-wider font-semibold mb-1">Formulation</span>
                      <span className={`text-sm font-bold ${textTheme}`}>Sugar-Free Active</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "ingredients" && (
                <motion.div
                  key="ingredients"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeContent.ingredients.map((ing, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-cream/30 border border-chocolate-dark/5 flex items-start gap-3"
                      >
                        <div className="p-2 rounded-xl bg-milk-white shadow-sm">
                          <Info className={`w-4 h-4 ${accentText}`} />
                        </div>
                        <div>
                          <h4 className={`text-sm font-bold ${textTheme}`}>{ing.name}</h4>
                          <p className="text-xs text-chocolate-dark/65">{ing.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "storage" && (
                <motion.div
                  key="storage"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {activeContent.storage.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isChocolate ? "bg-[#E6C594]/30 text-chocolate-dark" : "bg-rose-medium/20 text-rose-dark"
                      }`}>
                        {idx + 1}
                      </span>
                      <p className="text-sm md:text-base text-chocolate-dark/80 leading-relaxed pt-0.5">
                        {step}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
