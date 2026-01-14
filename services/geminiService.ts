
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface AnalysisResult {
  foodName: string;
  calories: number;
  macros: {
    carbs: number;
    protein: number;
    fat: number;
  };
  confidence: number;
}

export const analyzeFoodImage = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
              },
            },
            {
              text: "Analyze this food image. Provide the common name of the food, estimated calories, and macronutrients (carbs, protein, fat in grams). Return the data in valid JSON format.",
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            foodName: { type: Type.STRING, description: "Name of the food identified" },
            calories: { type: Type.NUMBER, description: "Total calories estimated" },
            macros: {
              type: Type.OBJECT,
              properties: {
                carbs: { type: Type.NUMBER },
                protein: { type: Type.NUMBER },
                fat: { type: Type.NUMBER },
              },
              required: ["carbs", "protein", "fat"],
            },
            confidence: { type: Type.NUMBER, description: "Percentage confidence (0-1)" },
          },
          required: ["foodName", "calories", "macros", "confidence"],
        },
      },
    });

    const resultStr = response.text || "{}";
    return JSON.parse(resultStr) as AnalysisResult;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw error;
  }
};
