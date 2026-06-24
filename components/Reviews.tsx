"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewsProps {
  flavor: "chocolate" | "rose";
}

export default function Reviews({ flavor }: ReviewsProps) {
  const isChocolate = flavor === "chocolate";

  const reviews = [
    {
      stars: 5,
      title: "Rich Chocolate Taste",
      text: "I was skeptical about sugar-free drinks, but this chocolate milk is incredibly rich and creamy! It feels like a high-end dessert without any of the calorie guilt.",
      author: "Aditi Sharma",
      role: "Fitness Enthusiast",
    },
    {
      stars: 5,
      title: "Perfect After Workout",
      text: "The rose flavor is highly refreshing! Drinking it ice-cold after a hard gym session gives me instant energy and hydration. Absolutely love the zero added sugar formulation.",
      author: "Rohit Verma",
      role: "Crossfit Athlete",
    },
    {
      stars: 5,
      title: "No Sugar Added",
      text: "It is thick, velvety, and sweet enough to satisfy my sweet tooth. My kids love it too, and I feel good knowing there's no junk sugar in it. Amul did an amazing job.",
      author: "Priya Nair",
      role: "Parent & Dietitian",
    },
    {
      stars: 5,
      title: "Refreshing Anytime",
      text: "Double sealed bottle means I can take it anywhere. I stock up my office fridge with these. It is my go-to evening snack. Great brand heritage meets modern health.",
      author: "Siddharth Sen",
      role: "Software Architect",
    },
  ];

  // Dynamic Stylings
  const textTheme = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const starColor = isChocolate ? "text-[#E6C594]" : "text-rose-medium";
  const cardBorder = isChocolate ? "border-chocolate-dark/10" : "border-rose-dark/10";
  const cardBg = "bg-white/45 backdrop-blur-lg border border-white/50 shadow-lg";

  return (
    <section
      id="reviews"
      className="py-28 px-6 md:px-12 bg-cream/70 overflow-hidden relative"
    >
      {/* Dynamic Background Light Plates */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-white/20 blur-[100px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-white/20 blur-[100px] pointer-events-none animate-pulse-slow [animation-delay:4s]" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
            Testimonials
          </span>
          <h2 className={`font-display text-4xl md:text-6xl font-black tracking-tight ${textTheme} mb-6`}>
            Why Customers Love It
          </h2>
          <p className="font-sans text-base md:text-lg text-chocolate-dark/75 leading-relaxed">
            Discover what people are saying about the revolutionary sugar-free dairy experience. Real reviews from real users.
          </p>
        </div>

        {/* Floating Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{
                y: -6,
                scale: 1.015,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.05)",
                transition: { duration: 0.2 },
              }}
              className={`p-8 rounded-[32px] flex flex-col justify-between text-left transition-all duration-500 hover:border-white/80 group ${cardBg} ${
                idx % 2 === 1 ? "animate-float" : "animate-float-delayed"
              }`}
            >
              {/* Review Header */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(rev.stars)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 fill-current ${starColor}`} />
                    ))}
                  </div>
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-chocolate-dark/10 group-hover:text-chocolate-dark/20 transition-colors" />
                </div>

                {/* Title */}
                <h3 className={`font-display text-2xl font-extrabold tracking-tight ${textTheme} mb-4`}>
                  {rev.title}
                </h3>

                {/* Text */}
                <p className="font-sans text-sm md:text-base text-chocolate-dark/75 leading-relaxed mb-8 italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Review Footer */}
              <div className="flex items-center gap-3 border-t border-chocolate-dark/5 pt-6">
                {/* User Avatar Initials */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold bg-chocolate-dark/5 ${textTheme}`}>
                  {rev.author[0]}
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${textTheme}`}>{rev.author}</h4>
                  <p className="text-xs text-chocolate-dark/55">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
