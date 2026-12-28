import { runAgent, type AgentRun } from "@model-swap-lab/core";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error("Set GEMINI_API_KEY in .env");

const MODELS = ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite"];
const QUESTIONS = [
  "Is The Quiet Orbit in stock?",
  "Can I return order bk-1002?",
  "Can I return everything in order BK-1005?",
  "Where is my order?",
];

function summarize(run: AgentRun) {
  const tools = run.steps.flatMap((s) => s.toolCalls.map((c) => c.name));
  const served = [...new Set(run.steps.map((s) => s.modelVersion))];
  const tokens = run.steps.reduce(
    (sum, s) =>
      sum + (s.usage?.promptTokenCount ?? 0) + (s.usage?.candidatesTokenCount ?? 0) + (s.usage?.thoughtsTokenCount ?? 0),
    0,
  );
  return { steps: run.steps.length, tools, served, tokens };
}

for (const question of QUESTIONS) {
  console.log(`\n=== ${question}`);
  for (const model of MODELS) {
    try {
      const run = await runAgent(apiKey, model, question);
      const s = summarize(run);
      console.log(`\n[${model}] served by ${s.served.join(", ")} | ${s.steps} calls | tools: ${s.tools.join(", ") || "none"} | ${s.tokens} tokens`);
      console.log(run.error ? `ERROR: ${run.error}` : run.answer);
    } catch (err) {
      console.log(`\n[${model}] ERROR: ${(err as Error).message}`);
    }
  }
}