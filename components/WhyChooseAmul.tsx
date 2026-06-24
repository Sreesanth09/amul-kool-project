"use client";

import { motion } from "framer-motion";
import { Award, Ban, Zap, CheckCircle2, ShieldCheck, CalendarRange } from "lucide-react";

interface WhyChooseAmulProps {
  flavor: "chocolate" | "rose";
}

export default function WhyChooseAmul({ flavor }: WhyChooseAmulProps) {
  const isChocolate = flavor === "chocolate";

  const cards = [
    {
      icon: Award,
      title: "Premium Dairy Quality",
      desc: "Farm-fresh milk sourced directly from trusted local cooperatives, maintaining the highest standards of purity.",
    },
    {
      icon: Ban,
      title: "No Added Sugar",
      desc: "Enjoy a naturally delicious, guilt-free chocolate or rose treat sweetened with smart plant-based alternatives.",
    },
    {
      icon: CheckCircle2,
      title: "Ready to Drink",
      desc: "Perfectly brewed, blended, and sealed. Just pop the cap and dive straight into creamy, refreshing luxury.",
    },
    {
      icon: Zap,
      title: "Anytime Energy",
      desc: "Packed with essential milk nutrients and proteins. Ideal for active workouts, work marathons, or study sessions.",
    },
    {
      icon: CalendarRange,
      title: "Long Shelf Life",
      desc: "Sterilized under advanced aseptic processes. Keeps fresh without refrigeration until opened.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Since Generations",
      desc: "Crafted by Amul, India’s pioneer dairy brand. A heritage of taste and trust loved by millions.",
    },
  ];

  // Colors based on active flavor
  const themeTextColor = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const themeIconColor = isChocolate ? "text-[#E6C594]" : "text-[#D15B70]";
  const themeCardBg = "bg-white/40 border-white/30";

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="why-amul"
      className="relative py-28 px-6 md:px-12 bg-cream/70 overflow-hidden"
    >
      {/* Decorative Blur Background Plates */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-white/30 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-white/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
            Pure Craftsmanship
          </span>
          <h2 className={`font-display text-4xl md:text-6xl font-black tracking-tight ${themeTextColor} mb-6`}>
            Why Choose Amul Kool?
          </h2>
          <p className="font-sans text-base md:text-lg text-chocolate-dark/75 leading-relaxed">
            We combine traditional dairy mastery with forward-thinking nutrition to bring you a premium drink that respects your lifestyle.
          </p>
        </div>

        {/* Animated Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 20px 40px -15px rgba(74, 42, 27, 0.08)",
                  transition: { duration: 0.3 }
                }}
                className={`p-8 rounded-[24px] backdrop-blur-md border ${themeCardBg} flex flex-col items-start text-left transition-colors duration-300`}
              >
                {/* Icon Container */}
                <div className={`p-4 rounded-2xl bg-milk-white shadow-sm mb-6 ${themeTextColor}`}>
                  <Icon className={`w-7 h-7 ${themeIconColor}`} />
                </div>

                {/* Card Title */}
                <h3 className={`font-display text-2xl font-bold tracking-tight ${themeTextColor} mb-4`}>
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="font-sans text-sm md:text-base text-chocolate-dark/75 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
