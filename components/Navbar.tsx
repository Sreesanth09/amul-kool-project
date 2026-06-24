"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

interface NavbarProps {
  flavor: "chocolate" | "rose";
}

export default function Navbar({ flavor }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Product", href: "#product" },
    { name: "Nutrition", href: "#nutrition" },
    { name: "Why Amul", href: "#why-amul" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
  ];

  // Dynamic colors based on flavor
  const textTheme = flavor === "chocolate" ? "text-chocolate-dark" : "text-rose-dark";
  const borderTheme = flavor === "chocolate" ? "border-chocolate-dark/10" : "border-rose-dark/10";
  const hoverTheme = flavor === "chocolate" ? "hover:text-chocolate-light" : "hover:text-rose-medium";
  const btnBgTheme = flavor === "chocolate" ? "bg-chocolate-dark text-milk-white hover:bg-chocolate-medium" : "bg-rose-dark text-milk-white hover:bg-rose-medium";

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(offsetPosition, { duration: 1.2 });
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4 md:px-12 ${
        isScrolled
          ? "bg-milk-white/75 backdrop-blur-md shadow-sm border-b border-white/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group" onClick={(e) => handleLinkClick(e, "#home")}>
          <span className={`font-display text-2xl font-black tracking-tight ${textTheme} transition-colors duration-300`}>
            AMUL <span className="text-amul-red font-extrabold group-hover:scale-105 inline-block transition-transform duration-300">KOOL</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`transition-colors duration-300 ${
                isScrolled ? "text-chocolate-dark/80" : "text-chocolate-dark"
              } ${hoverTheme}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => {
              const element = document.getElementById("cta");
              if (element) {
                (window as any).lenis?.scrollTo(element);
              }
            }}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 active:scale-95 shadow-md shadow-black/5 hover:shadow-lg ${btnBgTheme}`}
          >
            <ShoppingBag className="w-4 h-4" />
            BUY NOW
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 rounded-full transition-colors duration-300 ${textTheme}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-milk-white/95 backdrop-blur-xl shadow-lg border-b ${borderTheme} overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-[350px] opacity-100 py-6" : "max-h-0 opacity-0 py-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-5 font-sans font-semibold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-chocolate-dark hover:text-amul-red transition-colors duration-200 text-lg`}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              const element = document.getElementById("cta");
              if (element) {
                (window as any).lenis?.scrollTo(element);
              }
            }}
            className={`flex items-center gap-2 px-8 py-3 rounded-full text-base font-semibold tracking-wider shadow-md w-[80%] justify-center mt-2 ${btnBgTheme}`}
          >
            <ShoppingBag className="w-5 h-5" />
            BUY NOW
          </button>
        </div>
      </div>
    </nav>
  );
}
