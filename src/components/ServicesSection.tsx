import React from "react";
import { motion } from "motion/react";
import { 
  Code2, 
  Video, 
  Palette, 
  Bot, 
  Clapperboard, 
  Share2, 
  Megaphone,
  ArrowUpRight,
  Check
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  icon: React.ElementType;
  description: string;
  technologies: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Web Development",
    icon: Code2,
    description: "High-speed modern websites, web applications, and custom e-commerce platforms engineered for extreme performance.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Vite"]
  },
  {
    id: "video-editing",
    title: "Video Editing",
    icon: Video,
    description: "Cinematic post-production, commercial ads, YouTube long-form content, and high-retention reel edits.",
    technologies: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects", "Color Grading", "Sound Design"]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    icon: Palette,
    description: "Brand identity, logos, pitch decks, social media banners, and modern UI/UX design visual assets.",
    technologies: ["Photoshop", "Illustrator", "Figma", "Canva Pro", "Vector Graphics"]
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    icon: Bot,
    description: "Custom AI workflows, automated lead bots, intelligent CRM synchronization, and operational efficiency tools.",
    technologies: ["Python", "Gemini API", "OpenAI API", "Zapier / Make", "Custom Bots"]
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    icon: Clapperboard,
    description: "2D & 3D animated visual assets, kinetic typography, logo intros, and dynamic promotional motion videos.",
    technologies: ["After Effects", "Cinema 4D", "Lottie / Rive", "Blender"]
  },
  {
    id: "smm",
    title: "Social Media Management",
    icon: Share2,
    description: "End-to-end content calendar creation, caption writing, audience engagement, and brand organic growth.",
    technologies: ["Meta Business Suite", "Content Strategy", "Analytics", "Buffer / Hootsuite"]
  },
  {
    id: "meta-ads",
    title: "Meta Ads & Growth Marketing",
    icon: Megaphone,
    description: "High-ROI Facebook and Instagram ad campaigns, custom audience targeting, pixel integration, and copy testing.",
    technologies: ["Meta Ads Manager", "Facebook Pixel", "CAPI", "A/B Testing", "Conversion API"]
  }
];

export const ServicesSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative py-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto pb-12">
          <span className="text-[10px] uppercase tracking-[0.4em] text-blue-400 font-bold block mb-2">
            Services & Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white font-serif-editorial italic">
            What We Build & Deliver
          </h2>
          <p className="text-sm text-gray-400 font-light mt-3 max-w-xl mx-auto leading-relaxed">
            Core digital agency specializations powered by modern industry technologies.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 backdrop-blur-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight mb-2 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 block">
                    Technologies Used:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300 flex items-center space-x-1"
                      >
                        <Check className="w-2.5 h-2.5 text-blue-400" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
