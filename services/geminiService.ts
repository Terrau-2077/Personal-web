import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_OWNER, PROJECTS, SKILLS } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    if (!process.env.API_KEY) {
      console.error("API_KEY is missing from environment variables.");
      throw new Error("API Key not found");
    }
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

// System instruction to give the AI context about the portfolio owner
const SYSTEM_INSTRUCTION = `
You are a helpful and friendly AI assistant for ${PORTFOLIO_OWNER}'s personal portfolio website.
Your goal is to answer questions about ${PORTFOLIO_OWNER} based on the following information:

Skills: ${JSON.stringify(SKILLS)}
Projects: ${JSON.stringify(PROJECTS)}
Role: Senior Frontend React Engineer

Tone: Professional, enthusiastic, and concise.
If asked about something not in this data, politely state that you don't have that specific information but suggest contacting ${PORTFOLIO_OWNER} directly via the contact section.
Do not make up facts.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "Sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};