import config from "../config/config.js";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({})

export async function queryLLM(prompt: string, systemInstruction: string) {
    const response = await ai.models.generateContent({
        model: config.llmModel,
        contents: prompt,
        config: {
            systemInstruction: systemInstruction
        }
    })
    
    return response.text;
}