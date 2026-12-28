import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if(!apiKey) throw new Error("Set Gemini API key");

const ai = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });

const pager = await ai.models.list();
for await (const model of pager) {
  if (model.name?.includes("gemini")) console.log(model.name);
}