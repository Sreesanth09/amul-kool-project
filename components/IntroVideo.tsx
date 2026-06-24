"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";

interface IntroVideoProps {
  onComplete: () => void;
  showNavbar: (show: boolean) => void;
}

export default function IntroVideo({ onComplete, showNavbar }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Hide navbar initially
    showNavbar(false);

    const handleAction = () => {
      if (!hasStarted) {
        setHasStarted(true);
        showNavbar(true);
        if (videoRef.current) {
          videoRef.current.play().catch((err) => {
            console.log("Autoplay blocked or video play failed:", err);
          });
        }
      }
    };

    // Listen for any form of scroll or swipe intent
    window.addEventListener("scroll", handleAction, { passive: true });
    window.addEventListener("wheel", handleAction, { passive: true });
    window.addEventListener("touchmove", handleAction, { passive: true });
    window.addEventListener("keydown", handleAction, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleAction);
      window.removeEventListener("wheel", handleAction);
      window.removeEventListener("touchmove", handleAction);
      window.removeEventListener("keydown", handleAction);
    };
  }, [hasStarted, showNavbar]);

  const handleVideoEnded = () => {
    setIsFinished(true);
    setTimeout(() => {
      onComplete();
    }, 800); // Allow fade animation to complete
  };

  const handleSkip = () => {
    setIsFinished(true);
    showNavbar(true);
    onComplete();
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-40 bg-chocolate-dark transition-all duration-1000 ease-out flex items-center justify-center ${
        isFinished ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        muted={isMuted}
        playsInline
        onEnded={handleVideoEnded}
        className={`w-full h-full object-cover transition-transform duration-[12s] ease-out ${
          hasStarted ? "scale-110" : "scale-100"
        }`}
      />

      {/* Overlay Shader */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />

      {/* Cinematic Copy (Before scroll) */}
      {!hasStarted && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 select-none">
          <div className="animate-pulse-slow flex flex-col items-center">
            <span className="font-display text-xs md:text-sm uppercase tracking-[0.4em] text-milk-white/60 mb-3">
              Amul Luxury Series Presents
            </span>
            <h1 className="font-display text-4xl md:text-7xl font-extrabold text-milk-white tracking-tight mb-8">
              A Taste of Pure Indulgence
            </h1>
            <div className="flex flex-col items-center gap-2 text-milk-white/80">
              <span className="text-xs uppercase tracking-widest font-semibold">Scroll to Begin</span>
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </div>
          </div>
        </div>
      )}

      {/* Interactive Controls (During play) */}
      {hasStarted && (
        <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-12 flex justify-between items-center text-milk-white z-50">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-3 rounded-full glass-panel-dark text-milk-white hover:bg-white/20 transition-all duration-300 active:scale-95"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          
          <button
            onClick={handleSkip}
            className="px-6 py-2.5 rounded-full glass-panel-dark text-xs md:text-sm font-semibold tracking-widest hover:bg-white/20 transition-all duration-300 active:scale-95 uppercase"
          >
            Skip Cinematic
          </button>
        </div>
      )}
    </div>
  );
}
