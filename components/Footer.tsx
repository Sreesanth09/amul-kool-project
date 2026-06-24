"use client";

import { useState } from "react";
import { Send, Globe } from "lucide-react";

interface FooterProps {
  flavor: "chocolate" | "rose";
}

export default function Footer({ flavor }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const isChocolate = flavor === "chocolate";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  // Dynamic Stylings
  const textTheme = isChocolate ? "text-[#E6C594]" : "text-rose-medium";
  const btnBg = isChocolate ? "bg-[#E6C594] text-chocolate-dark hover:bg-[#D5B382]" : "bg-rose-medium text-milk-white hover:bg-rose-dark";
  const borderTheme = "border-white/5";

  return (
    <footer className="bg-[#0A0402] text-milk-white pt-24 pb-12 px-6 md:px-12 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative">
        
        {/* Top Grid: Newsletter and Brand details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5 items-center">
          {/* Brand Info */}
          <div className="lg:col-span-5 text-left">
            <span className="font-display text-2xl font-black tracking-tight text-milk-white mb-4 block">
              AMUL <span className="text-amul-red font-extrabold">KOOL</span>
            </span>
            <p className="font-sans text-sm text-white/50 max-w-sm leading-relaxed">
              Experience sugar-free luxury. A premium dairy-based beverage crafted with pasture milk and fine cocoa, setting a new benchmark for clean, decadent refreshments.
            </p>
          </div>

          {/* Newsletter subscription */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end w-full">
            <div className="w-full max-w-md text-left">
              <span className="text-xs uppercase tracking-widest text-white/40 font-bold mb-3 block">
                Stay Updated
              </span>
              <h4 className="font-display text-lg font-bold text-milk-white mb-4">
                Subscribe to our newsletter for exclusive releases.
              </h4>
              
              <form onSubmit={handleSubscribe} className="flex w-full gap-2 relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 px-5 py-3 rounded-full text-sm font-sans focus:outline-none focus:border-white/30 transition-colors placeholder-white/30"
                  required
                />
                <button
                  type="submit"
                  className={`px-5 py-3 rounded-full flex items-center justify-center transition-all duration-300 active:scale-95 absolute right-1.5 top-1.5 bottom-1.5 ${btnBg}`}
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {subscribed && (
                <span className={`text-xs mt-2 block font-sans font-semibold ${textTheme}`}>
                  Subscription successful! Welcome to Amul Kool Luxury.
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Middle Division: Link grids */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left pb-16 border-b border-white/5 text-sm font-sans">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h5 className="font-display text-xs uppercase tracking-widest text-white/40 font-bold">
              Flavor Blends
            </h5>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Gourmet Chocolate</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Aromatic Petals Rose</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Classic Badam (Coming soon)</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Vanilla Breeze (Coming soon)</a>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h5 className="font-display text-xs uppercase tracking-widest text-white/40 font-bold">
              Company
            </h5>
            <a href="#brand-story" className="text-white/60 hover:text-milk-white transition-colors">Our Story</a>
            <a href="#why-amul" className="text-white/60 hover:text-milk-white transition-colors">Sourcing Model</a>
            <a href="#why-amul" className="text-white/60 hover:text-milk-white transition-colors">Farmers Cooperatives</a>
            <a href="#why-amul" className="text-white/60 hover:text-milk-white transition-colors">Press & Media</a>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h5 className="font-display text-xs uppercase tracking-widest text-white/40 font-bold">
              Support
            </h5>
            <a href="#faq" className="text-white/60 hover:text-milk-white transition-colors">FAQ</a>
            <a href="#cta" className="text-white/60 hover:text-milk-white transition-colors">Where to Buy</a>
            <a href="#cta" className="text-white/60 hover:text-milk-white transition-colors">Contact Support</a>
            <a href="#cta" className="text-white/60 hover:text-milk-white transition-colors">Corporate Sales</a>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-4">
            <h5 className="font-display text-xs uppercase tracking-widest text-white/40 font-bold">
              Legal
            </h5>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Privacy Policy</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Terms of Service</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Cookie Preferences</a>
            <a href="#home" className="text-white/60 hover:text-milk-white transition-colors">Accessibility AA</a>
          </div>
        </div>

        {/* Bottom Division: Copyright & Socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/40 font-sans font-semibold">
          <span>&copy; {new Date().getFullYear()} GCMMF (Amul Dairy Cooperative). All Rights Reserved.</span>

          {/* Social icons */}
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-white/60 hover:text-milk-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-white/60 hover:text-milk-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-white/60 hover:text-milk-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href="https://amul.com"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full bg-white/5 text-white/60 hover:text-milk-white hover:bg-white/10 transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
