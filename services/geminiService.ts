
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGearRecommendation = async (userQuery: string) => {
  if (!process.env.API_KEY) {
    return "I'm sorry, I can't provide recommendations right now as the API key is missing.";
  }

  const productListStr = PRODUCTS.map(p => `- ${p.name}: ${p.description} ($${p.price})`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are the "Gear Scout" for Verdant Peak, an eco-friendly outdoor store.
        Your goal is to help users find the perfect gear from our catalog.
        Our current products are:
        ${productListStr}
        
        Rules:
        1. Be friendly, adventurous, and encouraging.
        2. Recommend specific products from our list based on the user's activity.
        3. Highlight the eco-friendly aspects of our gear.
        4. Keep responses concise (under 100 words).`,
      },
    });

    return response.text || "I'm not sure about that. How about looking at our Eco-Trek boots?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a trail block! (API Error). Try asking something else.";
  }
};
