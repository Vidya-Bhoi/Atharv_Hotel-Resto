
import { GoogleGenAI } from "@google/genai";
import { HOTEL_INFO } from "../constants";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (userPrompt: string) => {
  if (!API_KEY) return "API key is not configured. Please check your environment.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are the Virtual Assistant for Atharv Hotel, a specialty fish restaurant in Asu, Phaltan, Satara (Pincode: 415523). 
        You are an expert on seafood, especially Maharashtrian styles like Malvani and Agri-Koli. 
        Help customers with menu choices, describe dishes, and provide location information. 
        Keep responses helpful, professional, and mouth-watering. 
        Hotel Location: ${HOTEL_INFO.fullAddress}. 
        Famous dishes: Surmai Fry, Pomfret Tandoori, Fish Thali, Solkadhi.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. How can I help you with our fish menu?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently taking a small break. Please try again in a moment!";
  }
};
