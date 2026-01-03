
import { GoogleGenAI, Type } from "@google/genai";
import { Activity } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSustainabilityInsights = async (activities: Activity[]) => {
  const activitySummary = activities.map(a => `${a.category}: ${a.description} (${a.emissions}kg CO2e)`).join('\n');
  
  const prompt = `
    Analyze the following user sustainability activities and provide:
    1. A summary of their biggest carbon drivers.
    2. Three personalized, actionable recommendations to reduce their footprint.
    3. A motivational tip based on their habits.

    User Data:
    ${activitySummary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  impact: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                  reductionValue: { type: Type.NUMBER }
                },
                required: ['title', 'description', 'impact', 'reductionValue']
              }
            },
            motivationalTip: { type: Type.STRING }
          },
          required: ['analysis', 'recommendations', 'motivationalTip']
        }
      }
    });

    // Property text is a getter, so it is accessed as response.text
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error fetching AI insights:", error);
    return null;
  }
};
