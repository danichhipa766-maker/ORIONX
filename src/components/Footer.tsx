import React from "react";
import { MessageSquare, Facebook, ArrowUpRight, Cpu } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/10 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col">
              <span className="text-3xl font-bold tracking-tighter text-white">
                ORION<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">X</span>
              </span>
              <span className="text-[9px] font-semibold tracking-[0.25em] uppercase text-gray-400 mt-0.5">
                INNOVATE &bull; GROW &bull; SUCCEED
              </span>
            </div>

            <p className="text-xs text-gray-400 max-w-sm font-light leading-relaxed">
              Futuristic digital agency architecture engineering high-speed web apps, cinematic video editing, graphic design, motion graphics, and aggressive Meta growth marketing.
            </p>

            <div className="text-xs text-gray-400 font-mono">
              Established 2026 by <strong className="text-white font-medium">Daniyal Chhipa</strong> (17 Years Old)
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-blue-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li>
                <button onClick={() => scrollToSection("hero")} className="hover:text-blue-400 transition-colors">
                  Overview
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("stats")} className="hover:text-blue-400 transition-colors">
                  Milestones
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-blue-400 transition-colors">
                  Services & Technologies
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="hover:text-blue-400 transition-colors">
                  About Founder
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("contact")} className="hover:text-blue-400 transition-colors">
                  Contact Form
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-blue-400">
              Official Page
            </h4>

            <div className="space-y-2.5">
              <a
                href="https://www.facebook.com/orionxofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/40 text-xs text-blue-300 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <Facebook className="w-4 h-4 text-blue-400" />
                  <span className="font-mono">facebook.com/orionxofficial</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Socials, Copyright & Status Dots */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-500 font-mono gap-4">
          <div>
            &copy; 2026 OrionX. All Rights Reserved. Founder Daniyal Chhipa.
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-gray-400">Established 2026</span>
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-500 opacity-40"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-gray-500 opacity-40"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
