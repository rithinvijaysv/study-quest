
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { QuizQuestion } from "../types";

const API_KEY = process.env.API_KEY || '';

export const getAI = () => {
  if (!API_KEY) {
    console.error("API KEY is missing");
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

export const chatWithTutor = async (history: { role: string, parts: { text: string }[] }[], message: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [...history, { role: 'user', parts: [{ text: message }] }],
    config: {
      systemInstruction: "You are the 'Study Quest Tutor', a wise and encouraging mentor. Help the student understand complex topics by breaking them down into manageable 'quests'. Use analogies and clear language. Always keep the RPG theme: use terms like 'adventure', 'discovery', 'knowledge tokens', and 'mastery'.",
      temperature: 0.7,
    }
  });
  return response.text;
};

export const generateMnemonicImage = async (topic: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `Create a visual mnemonic for the study topic: ${topic}. The image should be helpful for a student to remember key concepts. Style: Vibrant digital art, slightly fantastical but clear and educational.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const generateQuiz = async (topic: string): Promise<QuizQuestion[]> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a 5-question multiple choice quiz about: ${topic}. Ensure it's challenging but fair.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctIndex", "explanation"]
        }
      }
    }
  });
  
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse quiz JSON", e);
    return [];
  }
};
