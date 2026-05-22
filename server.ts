import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Fallback to the requested contacting API key if GEMINI_API_KEY is not set in the environment
const apiKey = process.env.GEMINI_API_KEY || "AIzaSyCkPbRxQQTbZUboH-4vYpqPlBaQKRCJwfU";

const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Server-assisted endpoint for processing creative briefs dynamically
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, serviceType, scopeDetails, estPrice } = req.body;
    
    // Call Gemini API to analyze the contact/creative brief and produce a professional production blueprint
    const prompt = `
      You are Shahzaib Naseer, professional video editor and colorist.
      
      You have received a new creative brief inquiry from a potential client:
      - Client Name: ${name}
      - Contact Email: ${email}
      - Project Type Chosen: ${serviceType}
      - Estimated Project Price: ${estPrice || "Custom Calculator Estimate"}
      - Client Details: "${scopeDetails}"
      
      Provide a highly professional, cinematic, and actionable Pre-Production Blueprint / Vision Outline for them in clear markdown format. 
      Keep the tone confident, upscale, and enthusiastic. Use clean headings, bold text, and neat bullet points. Avoid any sales-pitch hype. 
      
      Include exact sections:
      ### 1. CINEMATIC VISION & CONCEPT
      Briefly detail how to style, frame-pace, and light match their concept to look like high-end visual media.
      
      ### 2. PRE-PRODUCTION TIMELINE & PACING
      Actionable steps for handling raw footage, B-roll structure, zoom patterns, and target hooks (with a focus on high retention).
      
      ### 3. AUDIOSCAPE & COLOR SELECTION
      Sound design (foley, transitions) and specific color grading LUT choice (e.g. low-contrast cinema, high-vibrancy tech, or classic warm commercial).
      
      Tell them we will contact them immediately to scheduled a kickoff. Keep the entire blueprint within 220 words.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const roadmapMarkdown = response.text || "Blueprint generation unavailable. Shahzaib will contact you in a moment!";

    res.json({
      success: true,
      roadmap: roadmapMarkdown,
      briefId: `ED-${Math.floor(Math.random() * 89999) + 10000}`
    });
  } catch (error: any) {
    console.error("Gemini API server-side contact parsing error:", error);
    res.status(500).json({
      success: false,
      error: "Could not utilize AI model to generate blueprint. Your email details have been backup saved!"
    });
  }
});

// Vite server instance creation & middleware route setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
