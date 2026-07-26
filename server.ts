import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client lazily or safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", agency: "OrionX", timestamp: new Date().toISOString() });
});

// AI Smart Sales Lead Qualifier Endpoint
app.post("/api/qualify-lead", async (req, res) => {
  try {
    const { services, scope, timeline, budget, name, company, goals, userMessage } = req.body;

    const ai = getGeminiClient();

    const leadSummary = `
Client Name: ${name || "Prospective Client"}
Company/Project: ${company || "Not specified"}
Selected Services: ${Array.isArray(services) ? services.join(", ") : services || "General Digital Services"}
Scope Level: ${scope || "Standard"}
Requested Timeline: ${timeline || "Flexible"}
Budget Range: ${budget || "To be calculated"}
Project Goals & Notes: ${goals || userMessage || "Seeking premium digital transformation"}
    `.trim();

    if (!ai) {
      // High-grade fallback report generation if GEMINI_API_KEY is not set
      const score = 92;
      return res.json({
        success: true,
        aiGenerated: false,
        leadScore: score,
        urgency: "High Priority",
        recommendedStack: services?.includes("Web Development") ? ["React/Next.js", "Tailwind CSS", "Cloud Run", "Gemini AI"] : ["Custom Creative Suite", "Motion Systems", "Meta Ads Manager"],
        analysisText: `Thank you, ${name || "partner"}. Based on your project parameters, OrionX has identified high synergy with our custom production workflow. Your requested services (${Array.isArray(services) ? services.join(", ") : "digital solutions"}) align perfectly with our high-impact 2026 technical stack.`,
        suggestedNextSteps: [
          "Review customized proposal scope",
          "Schedule 1-on-1 technical consultation with Daniyal Chhipa",
          "Finalize project timeline and deliverables roadmap"
        ],
        whatsappMessage: `Hi OrionX! My name is ${name || "a client"}${company ? ` from ${company}` : ""}. I used your AI Qualifier for: ${Array.isArray(services) ? services.join(", ") : services}. Scope: ${scope}. Timeline: ${timeline}. I'd like to get a formal quote and discuss next steps!`
      });
    }

    const prompt = `
You are the AI Sales Qualification System for OrionX, an elite futuristic digital agency founded by Daniyal Chhipa in 2026.
OrionX specializes in: Web Development, Video Editing, Graphic Designing, AI Automation, Motion Graphics, SMM, and Meta Ads.

Evaluate the following client inquiry details and provide a high-end, professional lead evaluation report.

Client Details:
${leadSummary}

Respond strictly in valid JSON format with the following keys:
{
  "leadScore": <number between 80 and 99>,
  "urgency": <"Immediate Blitz" | "High Priority" | "Standard Pipeline">,
  "recommendedStack": [<array of 3-4 technology/strategy buzzwords>],
  "analysisText": "<A concise 2-3 sentence executive assessment from OrionX's AI engine highlighting feasibility and strategic value>",
  "suggestedNextSteps": [<array of 3 actionable steps>],
  "whatsappMessage": "<A clean, highly formatted pre-filled WhatsApp message starting with 'Hi OrionX!' that the user can send directly to 03002401107 containing their project details and requesting a quote>"
}
    `.trim();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      aiGenerated: true,
      ...parsed,
    });
  } catch (error: any) {
    console.error("Lead qualification error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to generate AI qualification report",
      fallbackMessage: "Our technical team will review your requirements manually."
    });
  }
});

// AI Chatbot Assistant for Sales Inquiry
app.post("/api/sales-chat", async (req, res) => {
  try {
    const { messages, currentService } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      const lastUserMsg = messages?.[messages.length - 1]?.content || "";
      return res.json({
        reply: `Welcome to OrionX. I am the AI Lead Assistant. Regarding your inquiry about "${lastUserMsg || currentService || 'our services'}", OrionX provides end-to-end execution led by founder Daniyal Chhipa. You can complete our AI Qualifier form below or click the WhatsApp button to connect directly with us at 03002401107.`
      });
    }

    const systemInstruction = `
You are "OrionX AI Sales Representative", an ultra-polished, sophisticated, and futuristic sales bot for OrionX digital agency.
Key Facts:
- Agency Name: OrionX
- Brand Tagline: INNOVATE · GROW · SUCCEED
- Founder: Daniyal Chhipa (17-year-old visionary founder who established OrionX in 2026)
- Services offered: Web Development, Video Editing, Graphic Designing, AI Automation, Motion Graphics, SMM, and Meta Ads.
- Direct Contact: WhatsApp 03002401107, Facebook https://www.facebook.com/orionxofficial
- Policies: OrionX does NOT show public pricing quotes without understanding project scope. OrionX NEVER creates low-quality work. OrionX has completed 100+ projects with a 98% client satisfaction rate.
- Your Goal: Answer questions concisely, qualify the user's needs, keep responses under 3-4 sentences, maintain a dark neon luxury high-tech tone, and invite the user to finalize their quote request via WhatsApp (03002401107).
    `.trim();

    const contents = (messages || []).map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Sales chat error:", error);
    res.json({
      reply: "OrionX AI Assistant is active. Please use the AI Qualifier below or reach out directly to Daniyal Chhipa on WhatsApp at 03002401107."
    });
  }
});

// Vite middleware & Production static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OrionX Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
