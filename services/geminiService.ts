
import { GoogleGenAI, Type } from "@google/genai";

// Always use process.env.API_KEY directly for initialization as per instructions
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRaceAnalysis = async (score: number, distance: number, maxSpeedReached: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The player just finished a race in "Nitro Rush: Neon Streets". 
      Stats: Score: ${score}, Distance: ${Math.floor(distance)}m, Top Speed: ${Math.floor(maxSpeedReached)} km/h. 
      Act as a legendary high-stakes street racing coach. Provide a short, punchy, 2-sentence analysis of their performance and a racing title (e.g., "The Neon Ghost").`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rank: { type: Type.STRING },
            commentary: { type: Type.STRING }
          },
          required: ["rank", "commentary"]
        }
      }
    });

    // Correctly accessing the .text property of GenerateContentResponse
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      rank: "The Survivor",
      commentary: "Not bad for a rookie. Next time, lean into that nitro like you mean it."
    };
  }
};
