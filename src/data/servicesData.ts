import { ServiceItem } from "../types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    category: "Engineering & Architecture",
    badge: "Core Engineering",
    tagline: "Ultra-fast, high-converting digital web experiences built on modern frameworks.",
    shortDescription: "Custom Next.js & React architectures, enterprise web applications, and high-performance e-commerce portals engineered for rapid speed and maximum conversion.",
    fullDescription: "OrionX engineers bespoke web architectures using edge-computed React, Next.js, and Express backends. We build ultra-responsive web applications featuring server-side rendering, sub-second load times, complex API integrations, and cinematic dark-mode visual interfaces designed to establish industry dominance.",
    iconName: "Code2",
    accentColor: "blue",
    keyFeatures: [
      "Custom React & Next.js Single-Page & Full-Stack Apps",
      "Sub-Second Core Web Vitals & Edge Cloud Optimization",
      "Headless CMS, E-Commerce & Custom Enterprise Portals",
      "Complex API Gateway & Serverless Backend Architectures",
      "Responsive Glassmorphism & High-Contrast UI Systems"
    ],
    techStack: ["React 19", "Next.js", "TypeScript", "Express", "Tailwind CSS", "Cloud Run"],
    deliverables: [
      "Full Web Application Source Code",
      "Production Deployment Pipeline",
      "Performance Optimization Audit",
      "Security & API Encryption Layer"
    ]
  },
  {
    id: "video-editing",
    title: "Video Editing",
    category: "Cinematic Visuals",
    badge: "Post-Production",
    tagline: "Cinematic, high-retention video production that commands attention.",
    shortDescription: "High-impact commercial edits, viral short-form reels, dynamic sound design, and Hollywood-grade color grading tailored for high viewer retention.",
    fullDescription: "In a digital economy driven by visual hook rate and watch time, OrionX delivers high-end post-production video editing. We transform raw footage into captivating visual narratives utilizing dynamic pacing, custom soundscapes, visual effects, and surgical color grading.",
    iconName: "Video",
    accentColor: "violet",
    keyFeatures: [
      "High-Retention Short-Form Reels & TikTok Commercials",
      "Full-Length Brand Documentaries & Corporate Showcase",
      "Multi-Track Dynamic Sound Engineering & Foley FX",
      "DaVinci Resolve Hollywood Color Grading & Match",
      "Subtitled Engagement Captions & Kinetic Callouts"
    ],
    techStack: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition"],
    deliverables: [
      "Multi-Format Master Renders (4K, 1080p)",
      "Platform-Optimized Aspect Ratios (9:16, 16:9)",
      "Custom Audio Stems & SFX Library",
      "Uncompressed Video Assets"
    ]
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing",
    category: "Brand & Visual Identity",
    badge: "Visual Craft",
    tagline: "Luxurious brand identities, vector systems, and high-conversion visual graphics.",
    shortDescription: "Comprehensive brand identity kits, vector typography, UI/UX asset suites, and high-converting marketing creative collateral.",
    fullDescription: "OrionX creates brand identity systems that exude premium value. From precision vector logo guidelines and futuristic brand books to high-CTR advertisement creatives, every visual asset is crafted with mathematical precision and optical balance.",
    iconName: "Palette",
    accentColor: "silver",
    keyFeatures: [
      "Comprehensive Luxury Brand Identity & Style Guidelines",
      "Vector Typography & Metallic Custom Brand Systems",
      "High-CTR Performance Ad Creatives & Social Banners",
      "UI/UX Design Systems & Component Kit Libraries",
      "High-Resolution Print & Pitch Deck Design Assets"
    ],
    techStack: ["Figma", "Illustrator", "Photoshop", "InDesign"],
    deliverables: [
      "Scalable Vector Assets (SVG, AI, EPS)",
      "Brand Guidelines Manual",
      "UI/UX Component Tokens",
      "Social & Marketing Design Templates"
    ]
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    category: "Autonomous Systems",
    badge: "AI Systems",
    tagline: "Automated workflows, smart qualification bots, and custom LLM agents.",
    shortDescription: "End-to-end business process automation, custom Gemini AI agents, smart lead qualification, and CRM workflow orchestrations.",
    fullDescription: "Eliminate operational friction and scale client acquisition with OrionX autonomous AI systems. We build bespoke AI chatbots, automated lead qualification pipelines, CRM sync mechanisms, and intelligent workflow orchestrations that operate 24/7/365.",
    iconName: "Bot",
    accentColor: "gold",
    keyFeatures: [
      "Custom Gemini & OpenAI Autonomous Sales Agents",
      "Automated Lead Qualification & WhatsApp Routing",
      "Complex Multi-App API Workflows (Zapier, Make, Custom)",
      "Smart CRM Data Enrichment & Auto-Follow-Ups",
      "Real-Time Sentiment Analysis & Instant Inquiry Briefs"
    ],
    techStack: ["Gemini API", "Node.js/Express", "Make.com", "Webhooks", "REST APIs"],
    deliverables: [
      "Custom Conversational AI Bot Engine",
      "Automated Notification & Email Pipelines",
      "CRM Integration Setup",
      "System Documentation & Operator Dashboard"
    ]
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    category: "3D & Animation",
    badge: "Dynamic FX",
    tagline: "Hypnotic 3D visual effects, animated logos, and Kinetic UI motion.",
    shortDescription: "Sleek 3D logo reveals, product render animations, kinetic typography, and broadcast-quality broadcast visual packages.",
    fullDescription: "Breathing dynamic life into static concepts, OrionX produces cutting-edge motion graphics. We utilize physics-driven keyframe animation, 3D particle systems, and sleek metallic lighting effects to craft unforgettable brand intros and product visualizers.",
    iconName: "Sparkles",
    accentColor: "blue",
    keyFeatures: [
      "High-End 3D Logo Reveal & Brand Ident Animations",
      "Kinetic Typography & High-Tempo Commercial Intros",
      "Particle & Neon Light Array FX Visualizers",
      "Product Animation & Explainer Motion Graphics",
      "Broadcast-Ready Lower Thirds & Overlay Systems"
    ],
    techStack: ["After Effects", "Cinema 4D", "Blender", "Lottie/Rive"],
    deliverables: [
      "Transparent Alpha Overlay Files (MOV/ProRes)",
      "Web Lottie & SVG Animations",
      "High-Frame-Rate Master Video Renders",
      "Social Media Motion Loops"
    ]
  },
  {
    id: "smm",
    title: "SMM (Social Media)",
    category: "Organic Growth & Strategy",
    badge: "Brand Growth",
    tagline: "Strategic social media management designed to build active, loyal communities.",
    shortDescription: "Complete organic channel strategy, high-value content curation, community building, and multi-platform growth optimization.",
    fullDescription: "Building authority in modern markets requires a strategic social presence. OrionX manages your complete social media footprint across LinkedIn, Instagram, X (Twitter), and YouTube. We plan, schedule, and optimize content calendars that turn passive followers into high-ticket clients.",
    iconName: "Share2",
    accentColor: "violet",
    keyFeatures: [
      "Strategic Content Calendar Curation & Publishing",
      "High-Authority Copywriting & Hook Engineering",
      "Active Community Management & Direct Message Nurturing",
      "Cross-Platform Distribution (Instagram, LinkedIn, YouTube, X)",
      "Monthly Growth Analytics & Audience Insights Reports"
    ],
    techStack: ["Meta Business Suite", "Notion", "Metricool", "Buffer"],
    deliverables: [
      "Monthly Content Calendar Strategy",
      "High-Converting Copy & Hashtag Frameworks",
      "Community Engagement Logs",
      "Comprehensive Analytics Dashboard"
    ]
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    category: "Paid Performance Marketing",
    badge: "Performance Scale",
    tagline: "Data-driven Meta ad campaigns engineered for maximum return on ad spend (ROAS).",
    shortDescription: "Precision Facebook and Instagram ad campaigns, conversion funnel optimization, custom audience targeting, and high-ROAS scaling.",
    fullDescription: "Turn paid traffic into dependable revenue. OrionX designs and executes high-performance Meta advertising campaigns (Facebook & Instagram). From custom CAPI event pixel setups to multi-variant creative testing, we optimize every stage of your advertising funnel.",
    iconName: "TrendingUp",
    accentColor: "gold",
    keyFeatures: [
      "High-ROAS Facebook & Instagram Conversion Campaigns",
      "Advanced Pixel, CAPI (Conversions API) & Tracking Setup",
      "Laser-Focused Custom & Lookalike Audience Segmentation",
      "Rapid Creative A/B Testing & Copy Optimization",
      "Dedicated Funnel Scaling & Ad Spend Efficiency Audits"
    ],
    techStack: ["Meta Ads Manager", "Conversions API", "Google Tag Manager", "Analytics"],
    deliverables: [
      "Custom Campaign Architecture Setup",
      "High-CTR Creative & Ad Copy Variants",
      "Real-Time Conversion Tracking Setup",
      "Weekly Performance & ROAS Reports"
    ]
  }
];
