
import { GoogleGenAI } from "@google/genai";

// Kept only for "Deep Dive" if API Key is present, but not critical for core flow.
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getWordDeepDive = async (word: string): Promise<string> => {
  try {
    const ai = getClient();
    if (!ai) return "AI 功能未配置 (需要 API Key)";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a short, fascinating etymology or "fun fact" about the English word "${word}". Keep it under 50 words. Tone: Relaxed and educational.`,
    });
    
    return response.text || "No insights found.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return "无法获取 AI 详解 (请检查网络).";
  }
};
