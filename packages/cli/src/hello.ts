import { askOnce } from "@model-swap-lab/core";

const apiKey = process.env.GEMINI_API_KEY;
if(!apiKey) throw new Error("Set Gemini API key");

const models = ["gemini-flash-latest", "gemini-3.8-flash"];

for(const model of models) {
    const result = await askOnce(apiKey, model, "In one sentence, what is a bookstore?");
    console.log(`\nRequested: ${model}`);
    console.log(`Served by: ${result.modelVersion}`);
    console.log(`Tokens:    ${result.usage?.promptTokenCount} in, ${result.usage?.candidatesTokenCount} out`);
    console.log(`Answer:    ${result.text}`);
}
