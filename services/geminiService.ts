import { GoogleGenAI } from "@google/genai";
import { SystemState } from "../types";

export const getEnergyOptimizationAdvice = async (currentData: SystemState): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Act as an advanced Energy Management System AI assistant.
      Analyze the following JSON snapshot of an industrial microgrid:
      
      ${JSON.stringify(currentData)}

      Provide a concise 3-point strategy in Chinese (with English key terms in brackets) to:
      1. Reduce peak demand charges (降低需量电费).
      2. Improve self-consumption of PV (提高光伏自用率).
      3. Optimize battery storage usage (优化储能调度).
      
      Keep the tone professional, technical, and actionable. Return formatted markdown in Chinese.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "无法生成分析结果 (No analysis generated).";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "生成 AI 分析失败，请检查 API 密钥和网络连接。(Failed to generate AI analysis).";
  }
};