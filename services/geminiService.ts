import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API Key missing");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateSmartBio = async (keywords: string[], job: string): Promise<string> => {
  const ai = getAIClient();
  if (!ai) return "AI features unavailable. Please check your API key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a creative, short, and engaging dating app bio for a person who works as a ${job} and likes: ${keywords.join(', ')}. Keep it under 250 characters. Do not include hashtags.`,
    });
    return response.text || "Could not generate bio.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating bio.";
  }
};

export const generateIcebreaker = async (matchName: string, matchInterests: string[]): Promise<string> => {
  const ai = getAIClient();
  if (!ai) return "Hey! How's it going?";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a friendly, non-creepy, and witty icebreaker message to start a conversation with ${matchName} on a dating app. Their interests are: ${matchInterests.join(', ')}. Keep it under 1 sentence.`,
    });
    return response.text || "Hey! neat profile.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Hey! How are you?";
  }
};

export const checkProfileSafety = async (bio: string): Promise<{ safe: boolean; reason?: string }> => {
  const ai = getAIClient();
  if (!ai) return { safe: true };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following dating app bio for PII (Personally Identifiable Information) like phone numbers, full home addresses, or sensitive financial info. 
      Bio: "${bio}"
      Return ONLY a JSON object: { "safe": boolean, "reason": "string" }.`,
      config: { responseMimeType: 'application/json' }
    });
    
    const text = response.text;
    if(text) {
        return JSON.parse(text);
    }
    return { safe: true };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { safe: true };
  }
};