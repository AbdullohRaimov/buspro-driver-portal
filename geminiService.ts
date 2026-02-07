
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getComplaintAnalysis = async (complaints: any[]) => {
  const prompt = `
    Analyze the following driver complaints and provide a short summary of main areas for improvement and a positive encouragement note.
    Complaints: ${JSON.stringify(complaints)}
    Format the response as: "Summary: ... Encouragement: ..."
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to analyze complaints at this time.";
  }
};

export const getBusMaintenanceTips = async (stats: any) => {
  const prompt = `
    Based on these bus statistics: ${JSON.stringify(stats)}, give 3 quick maintenance tips for the driver.
  `;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Drive safely and check your tires regularly.";
  }
};
