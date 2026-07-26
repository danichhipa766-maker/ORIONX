import React from "react";
import { FuturisticBackground } from "./components/FuturisticBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { ServicesSection } from "./components/ServicesSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* Editorial Canvas Background */}
      <FuturisticBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Layout */}
      <main className="relative z-10">
        <Hero />
        <Stats />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Side WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
