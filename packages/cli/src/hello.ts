import { askOnce } from "@model-swap-lab/core";

const apiKey = process.env.GEMINI_API_KEY;
if(!apiKey) throw new Error("Set Gemini API key");

const models = [
  "gemini-3.6-flash",
  "gemini-3.7-flash",
  "gemini-3.8-flash",
  "gemini-flash-latest",
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-pro-latest",
];

for(const model of models) {
    try { 
        const result = await askOnce(apiKey, model, "In one sentence, what is a bookstore?");
        console.log(`\nRequested: ${model}`);
        console.log(`Served by: ${result.modelVersion}`);
        console.log(`Tokens:    ${result.usage?.promptTokenCount} in, ${result.usage?.candidatesTokenCount} out`);
        console.log(`Answer:    ${result.text}`);
    } catch (err) {
        console.log(`\nRequested: ${model}\nERROR: ${(err as Error).message}`);
    }
}
