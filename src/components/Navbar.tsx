import React, { useState, useEffect } from "react";
import { MessageSquare, Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/923002401107", "_blank");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.9)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo - Text ORIONX */}
          <div 
            onClick={() => scrollToSection("hero")}
            className="cursor-pointer group flex flex-col justify-center"
          >
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl sm:text-3xl font-bold tracking-tighter text-white">
                ORION<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">X</span>
              </span>
            </div>
            <span className="text-[9px] font-semibold tracking-[0.25em] uppercase text-gray-400 group-hover:text-blue-400 transition-colors">
              INNOVATE &bull; GROW &bull; SUCCEED
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-2 bg-white/[0.03] border border-white/10 rounded-full px-6 py-2 backdrop-blur-md">
            <button
              onClick={() => scrollToSection("hero")}
              className="px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-blue-400 transition-all"
            >
              Overview
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-blue-400 transition-all"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-blue-400 transition-all"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-blue-400 transition-all"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Button - Simple Contact scroll */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-5 py-2 border border-white/10 rounded-full bg-white/5 hover:bg-white/10 text-white text-[11px] uppercase tracking-[0.15em] font-semibold transition-all flex items-center space-x-2"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0c14] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-left py-2 text-sm font-medium text-slate-200 hover:text-blue-400"
            >
              Overview
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-left py-2 text-sm font-medium text-slate-200 hover:text-blue-400"
            >
              Services & Tech
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-left py-2 text-sm font-medium text-slate-200 hover:text-blue-400"
            >
              About Daniyal Chhipa
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-left py-2 text-sm font-medium text-slate-200 hover:text-blue-400"
            >
              Contact Form
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col space-y-3">
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full py-3 rounded-xl text-xs font-bold text-white bg-white/10 border border-white/20 flex items-center justify-center space-x-2"
            >
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
