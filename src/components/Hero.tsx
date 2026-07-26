import React from "react";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Zap, Cpu } from "lucide-react";

export const Hero: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Eyebrow */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-2"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold block">
                Pioneering Digital Frontiers &bull; Est. 2026
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-light leading-tight sm:leading-none tracking-tight text-white mb-6 italic font-serif-editorial"
            >
              Architecting <br />
              <span className="font-black not-italic bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
                Hyper-Modern
              </span> <br />
              Experiences & Scale.
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 max-w-lg text-sm sm:text-base leading-relaxed mb-6 font-light"
            >
              <strong className="text-white font-medium">OrionX</strong> transcends conventional design boundaries through custom high-speed web apps, cinematic video editing, motion graphics, and aggressive Meta growth marketing.
            </motion.p>

            {/* Feature Bullets */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap gap-2 pb-2"
            >
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-sm bg-white/5 border border-white/10 text-xs text-gray-300">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>100+ Projects Completed</span>
              </div>
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-sm bg-white/5 border border-white/10 text-xs text-gray-300">
                <Zap className="w-3.5 h-3.5 text-violet-400" />
                <span>98% Satisfied Clients</span>
              </div>
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-sm bg-white/5 border border-white/10 text-xs text-gray-300">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>7 Core Departments</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={scrollToServices}
                className="px-8 py-4 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-blue-400 transition-colors flex items-center space-x-2 shadow-lg"
              >
                <span>View Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={scrollToContact}
                className="px-6 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-widest transition-colors"
              >
                <span>Get in Touch</span>
              </button>
            </motion.div>

          </div>

          {/* Right Column: Founder & Overview Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="p-8 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <h3 className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold">OrionX Leadership</h3>
                <span className="text-[9px] text-gray-500 font-mono">[EST. 2026]</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full border border-violet-500/30 bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-xs font-mono text-violet-400">
                  DC
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white font-bold">Daniyal Chhipa</h4>
                  <p className="text-[11px] text-gray-400 leading-snug mt-1">
                    Founder & Lead Architect (Age 17). Pioneered OrionX in 2026 for high-performance digital services.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                  <span className="text-gray-400">Founded Year</span>
                  <span className="text-white font-mono font-bold">2026</span>
                </div>
                <div className="flex justify-between items-center text-xs py-2 border-b border-white/5">
                  <span className="text-gray-400">Core Services</span>
                  <span className="text-blue-400 font-mono">07 Specializations</span>
                </div>
                <div className="flex justify-between items-center text-xs py-2">
                  <span className="text-gray-400">Inquiry Response Time</span>
                  <span className="text-white font-mono">&lt; 15 Minutes</span>
                </div>
              </div>

              <button
                onClick={scrollToServices}
                className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono uppercase tracking-wider text-gray-300 transition-colors"
              >
                Explore Services & Tech
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
