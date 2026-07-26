import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { CheckCircle2, HeartHandshake, Bot, Cpu } from "lucide-react";

export const Stats: React.FC = () => {
  const [projectsCount, setProjectsCount] = useState(0);
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  useEffect(() => {
    // Smooth counting effect on mount
    const duration = 1500;
    const steps = 50;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setProjectsCount(Math.min(Math.floor(progress * 100), 100));
      setSatisfactionCount(Math.min(Math.floor(progress * 98), 98));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="stats" className="relative py-16 bg-[#050505] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto pb-10">
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold block mb-2">
            Verified Performance Metrics
          </span>
          <h2 className="text-2xl sm:text-3xl font-light text-white font-serif-editorial italic">
            Proven Track Record & Key Benchmarks
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Stat 1: 100+ Projects Completed */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] font-bold text-blue-400">
                [DELIVERY]
              </span>
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              {projectsCount}+
            </div>
            <div className="text-[10px] uppercase tracking-widest text-blue-400 mt-1.5 font-bold">
              Milestones Reached
            </div>
            <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
              Delivered across web engineering, video production, brand design, and growth campaigns.
            </p>
          </motion.div>

          {/* Stat 2: 98% Satisfied */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] font-bold text-violet-400">
                [RETENTION]
              </span>
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              {satisfactionCount}%
            </div>
            <div className="text-[10px] uppercase tracking-widest text-violet-400 mt-1.5 font-bold">
              Client Satisfaction
            </div>
            <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
              Consistent top-tier client ratings, repeat partnerships, and high retention rates.
            </p>
          </motion.div>

          {/* Stat 3: 24/7 AI Sales System */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] font-bold text-amber-400">
                [AUTONOMOUS]
              </span>
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              24/7
            </div>
            <div className="text-[10px] uppercase tracking-widest text-amber-400 mt-1.5 font-bold">
              Lead Qualification
            </div>
            <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
              Instant AI pricing inquiries and project scope evaluation powered by Gemini.
            </p>
          </motion.div>

          {/* Stat 4: 7 Specializations */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl transition-all group relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] font-bold text-emerald-400">
                [PILLARS]
              </span>
            </div>
            <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              07
            </div>
            <div className="text-[10px] uppercase tracking-widest text-emerald-400 mt-1.5 font-bold">
              Core Departments
            </div>
            <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
              Web Dev, Video Editing, Graphic Design, AI Automation, Motion, SMM, Meta Ads.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
