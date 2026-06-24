"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface BrandStoryProps {
  flavor: "chocolate" | "rose";
}

export default function BrandStory({ flavor }: BrandStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const isChocolate = flavor === "chocolate";

  const milestones = [
    {
      year: "1946",
      title: "Birth of Amul",
      desc: "Founded in Anand, Gujarat, as a response to the exploitation of local milk farmers by monopolistic milk syndicates. Guided by Sardar Vallabhbhai Patel and Tribhuvandas Patel, the foundation of cooperatised dairy was laid.",
    },
    {
      year: "1970",
      title: "The White Revolution",
      desc: "Amul spearheaded 'Operation Flood', the world's largest dairy development program. This transformed India from a milk-deficient nation into the world's largest milk producer, empowering millions of rural households.",
    },
    {
      year: "2000",
      title: "Modern Dairy Era",
      desc: "As the new millennium dawned, Amul integrated state-of-the-art aseptic packaging and high-tech processing plants, launching products like Amul Kool to suit modern, health-conscious urban lives.",
    },
    {
      year: "Today",
      title: "Trusted by Millions",
      desc: "Amul is now India's largest food brand and a household synonym for quality dairy. Millions start and end their days with Amul milk, cheese, butter, and premium beverages.",
    },
  ];

  useEffect(() => {
    const containerEl = containerRef.current;
    const progressLineEl = progressLineRef.current;
    if (!containerEl || !progressLineEl) return;

    // Timeline line progress animation
    const timelineTrigger = gsap.fromTo(
      progressLineEl,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerEl,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 0.5,
        },
      }
    );

    // Staggered points activation animation
    const milestoneBlocks = gsap.utils.toArray(".milestone-node");
    milestoneBlocks.forEach((block: any) => {
      gsap.fromTo(
        block,
        { opacity: 0.1, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: block,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      timelineTrigger.scrollTrigger?.kill();
      timelineTrigger.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [flavor]);

  const textTheme = isChocolate ? "text-chocolate-dark" : "text-rose-dark";
  const borderTheme = isChocolate ? "border-chocolate-dark/10" : "border-rose-dark/10";
  const activeDotBg = isChocolate ? "bg-[#E6C594]" : "bg-rose-medium";
  const glowColor = isChocolate ? "shadow-[#E6C594]/55" : "shadow-rose-medium/55";

  return (
    <section
      id="brand-story"
      ref={containerRef}
      className="py-28 px-6 md:px-12 bg-milk-white overflow-hidden relative"
    >
      <div className="max-w-5xl mx-auto relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-amul-red mb-4 block">
            Our Legacy
          </span>
          <h2 className={`font-display text-4xl md:text-6xl font-black tracking-tight ${textTheme} mb-6`}>
            The Amul Story
          </h2>
          <p className="font-sans text-base md:text-lg text-chocolate-dark/75 leading-relaxed">
            From a humble local cooperative to a global dairy pioneer. Follow our journey of empowerment, revolution, and premium taste.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative">
          
          {/* Timeline Center line backplate */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-chocolate-dark/10 -translate-x-1/2 z-0" />

          {/* Timeline Active line (Scrolled) */}
          <div
            ref={progressLineRef}
            className={`absolute left-4 md:left-1/2 top-0 w-[2px] bg-amul-red -translate-x-1/2 z-0`}
            style={{ height: "0%" }}
          />

          {/* Timeline milestones blocks */}
          <div className="space-y-20 relative z-10">
            {milestones.map((ms, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`milestone-node flex flex-col md:flex-row items-stretch w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left/Right Text Content Card */}
                  <div className="w-full md:w-[45%] pl-12 md:pl-0 text-left">
                    <div className="glass-panel p-8 rounded-[24px] border-chocolate-dark/5 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <span className="font-display text-xs uppercase tracking-[0.2em] font-black text-amul-red mb-2 block">
                        Milestone 0{idx + 1}
                      </span>
                      <h3 className={`font-display text-3xl font-black tracking-tight ${textTheme} mb-3`}>
                        {ms.title}
                      </h3>
                      <p className="font-sans text-sm md:text-base text-chocolate-dark/75 leading-relaxed">
                        {ms.desc}
                      </p>
                    </div>
                  </div>

                  {/* Absolute Timeline node dot */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-8 h-8 rounded-full border-[3px] border-milk-white bg-chocolate-dark/20 -translate-x-1/2 flex items-center justify-center shadow-md z-30 transition-all duration-500">
                    <div className={`w-3.5 h-3.5 rounded-full ${activeDotBg} shadow-lg ${glowColor} group-hover:scale-110`} />
                  </div>

                  {/* Spacer for structural balance on large displays */}
                  <div className="hidden md:block md:w-[45%]" />

                  {/* Year Tag absolute placement next to the timeline line */}
                  <div
                    className={`absolute left-12 md:left-auto md:top-6 font-display text-2xl font-black ${textTheme} tracking-tight select-none opacity-80 ${
                      isEven ? "md:right-[55%]" : "md:left-[55%]"
                    }`}
                  >
                    {ms.year}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
