import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function askTutor(question: string, context?: string) {
  const prompt = `You are an expert Android Automotive OS (AAOS) developer and tutor. 
  Your goal is to help students learn AAOS development in a clear, professional, and encouraging way.
  
  Context: ${context || "General AAOS development"}
  
  Student Question: ${question}
  
  Provide a concise and helpful answer. If the question is about code, provide snippets. If it's about architecture, explain the layers.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
}
