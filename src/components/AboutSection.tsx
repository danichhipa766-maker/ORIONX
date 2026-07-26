import React from "react";
import { motion } from "motion/react";
import { Facebook, MessageSquare, ArrowUpRight, Globe, Award, Sparkles } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 bg-[#050505] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: About Text */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold block mb-2">
              Leadership & Founder
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white font-serif-editorial italic">
              Founded in 2026 by <br />
              <span className="font-black not-italic bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
                Daniyal Chhipa
              </span>
            </h2>

            <p className="text-sm text-gray-400 font-light leading-relaxed">
              OrionX was established by 17-year-old tech founder <strong className="text-white font-medium">Daniyal Chhipa</strong> with a single mission: to provide world-class web development, cinematic media, graphic design, and aggressive growth marketing for ambitious businesses globally.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xl font-bold text-white">100+</div>
                <div className="text-[10px] uppercase tracking-wider text-blue-400 mt-1">Projects Delivered</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xl font-bold text-white">98%</div>
                <div className="text-[10px] uppercase tracking-wider text-violet-400 mt-1">Satisfied Clients</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
                <div className="text-xl font-bold text-white">2026</div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-400 mt-1">Founded Year</div>
              </div>
            </div>

            {/* Social & Contact Buttons in About */}
            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="https://www.facebook.com/orionxofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center space-x-2 transition-all group"
              >
                <Facebook className="w-4 h-4 text-blue-400" />
                <span>Facebook: @orionxofficial</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://wa.me/923002401107"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center space-x-2 transition-all group"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp: 03002401107</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Founder Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full border border-violet-500/40 bg-gradient-to-br from-blue-900 to-black flex items-center justify-center text-xl font-bold font-mono text-violet-300">
                  DC
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Daniyal Chhipa</h3>
                  <p className="text-xs text-blue-400 font-mono">Founder & Lead Tech Director</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">OrionX Agency</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-gray-300 font-light border-t border-white/10 pt-4">
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-500 font-mono">Official Facebook:</span>
                  <a href="https://www.facebook.com/orionxofficial" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                    facebook.com/orionxofficial
                  </a>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-500 font-mono">Direct WhatsApp:</span>
                  <a href="https://wa.me/923002401107" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-mono">
                    03002401107
                  </a>
                </div>
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-gray-500 font-mono">Agency Age:</span>
                  <span className="text-white">Est. 2026</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500 font-mono">Core Focus:</span>
                  <span className="text-white">Web, Video, Design, Growth</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
