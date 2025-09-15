
import { GoogleGenAI } from "@google/genai";
import type { GenerationParams } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateText(prompt: string, params: GenerationParams): Promise<string> {
  if (!prompt) {
    throw new Error("Prompt cannot be empty.");
  }
  
  try {
    // Per Gemini docs, when setting maxOutputTokens, a thinkingBudget must be set to reserve tokens
    // for the final output. We'll reserve half the tokens for thinking, and half for the output.
    // This prevents the model from using all tokens for "thinking" and returning an empty response.
    const thinkingBudget = Math.floor(params.maxOutputTokens / 2);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: params.temperature,
        topP: params.topP,
        topK: params.topK,
        maxOutputTokens: params.maxOutputTokens,
        thinkingConfig: { thinkingBudget: thinkingBudget },
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error generating text from Gemini API:", error);
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return "An unknown error occurred while generating text.";
  }
}
