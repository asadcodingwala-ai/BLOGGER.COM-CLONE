
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async generateBlogPost(topic: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a professional blog post about: ${topic}. 
      Return the output as a JSON object with 'title', 'excerpt', and 'content' (in Markdown format).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            excerpt: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "excerpt", "content"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  },

  async refineText(text: string, instruction: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an expert editor, ${instruction} the following blog content while maintaining the original meaning: \n\n ${text}`,
    });
    return response.text;
  }
};
