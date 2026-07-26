export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  accentColor: "blue" | "violet" | "gold" | "silver";
  keyFeatures: string[];
  techStack: string[];
  deliverables: string[];
}

export interface LeadQualificationInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  selectedServices: string[];
  scope: string;
  timeline: string;
  budgetRange: string;
  projectGoals: string;
}

export interface QualificationReport {
  leadScore: number;
  urgency: string;
  recommendedStack: string[];
  analysisText: string;
  suggestedNextSteps: string[];
  whatsappMessage: string;
  aiGenerated?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  content: string;
  timestamp: string;
}

export interface AgencyStat {
  id: string;
  label: string;
  value: string;
  numericValue: number;
  suffix: string;
  description: string;
  icon: string;
}
