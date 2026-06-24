"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQProps {
  flavor: "chocolate" | "rose";
}

export default function FAQ({ flavor }: FAQProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const isChocolate = flavor === "chocolate";

  const faqs = [
    {
      q: "Is Amul Kool Sugar Free completely free of added sugars?",
      a: "Yes, our premium Sugar Free range contains absolutely zero added sucrose (refined white sugar). It is sweetened using Maltitol, a plant-derived carbohydrate sweetener that offers a natural sweet taste with significantly lower calories and zero sugar crashes.",
    },
    {
      q: "Does Amul Kool require refrigeration prior to opening?",
      a: "No. Thanks to our advanced Ultra High Temperature (UHT) sterilization and high-quality multi-layer aseptic packaging, Amul Kool remains fresh at room temperature. You only need to refrigerate it after opening. However, we highly recommend serving it chilled for the best sensory experience.",
    },
    {
      q: "What is the source of milk in Amul Kool?",
      a: "We use 100% farm-fresh, premium double-toned milk sourced directly from local dairy cooperatives across India. By purchasing Amul Kool, you are directly supporting millions of local dairy farmers who receive 100% of the cooperative cooperative benefits.",
    },
    {
      q: "Is Maltitol safe for diabetic individuals?",
      a: "Maltitol has a very low glycemic index (around 35 compared to sucrose's 65), meaning it causes a much slower rise in blood glucose. While generally suitable for diabetics as a sugar alternative, it does contain carbohydrates, so we recommend monitoring intake or consulting your healthcare provider.",
    },
    {
      q: "What premium flavors are available in the Sugar Free line?",
      a: "The sugar-free series currently features our two most popular craft recipes: the decadent, deep gourmet Chocolate flavor and our fragrant, traditional Rose petal infusion.",
    },
  ];

  const textTheme = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const iconTheme = isChocolate ? "bg-[#E6C594]/20 text-chocolate-dark" : "bg-rose-medium/20 text-rose-dark";
  const hoverBg = isChocolate ? "hover:bg-cream/40" : "hover:bg-rose-light/40";

  return (
    <section
      id="faq"
      className="py-28 px-6 md:px-12 bg-cream/35 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
            Common Inquiries
          </span>
          <h2 className={`font-display text-4xl md:text-6xl font-black tracking-tight ${textTheme} mb-6`}>
            Frequently Asked
          </h2>
          <p className="font-sans text-base md:text-lg text-chocolate-dark/75 leading-relaxed">
            Have questions about the ingredients, storage, or health profiles? We have compiled the answers for you.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 font-sans">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-[24px] bg-white/45 backdrop-blur-md border border-white/50 overflow-hidden shadow-sm transition-all duration-300"
              >
                {/* Header click bar */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className={`w-full p-6 md:p-8 flex items-center justify-between text-left transition-colors duration-300 ${hoverBg}`}
                >
                  <span className={`text-base md:text-lg font-bold tracking-tight ${textTheme}`}>
                    {faq.q}
                  </span>
                  
                  {/* Plus/Minus Icon */}
                  <div className={`p-2 rounded-full shrink-0 ml-4 transition-transform duration-300 ${iconTheme}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated collapse content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 border-t border-chocolate-dark/5 text-sm md:text-base text-chocolate-dark/75 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
