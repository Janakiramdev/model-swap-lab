import { GoogleGenAI } from "@google/genai";

export async function askOnce(apiKey: string, model: string, prompt: string) {
    const ai = new GoogleGenAI({apiKey, apiVersion: 'v1beta'});
    const response= await ai.models.generateContent({ model, contents: prompt});
    return {
        text: response.text,
        modelVersion: response.modelVersion,
        usage: response.usageMetadata,
    };
}

export { runAgent, type AgentRun, type AgentStep } from "./agent";