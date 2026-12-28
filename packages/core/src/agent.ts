import { GoogleGenAI, type Content, type Part, type GenerateContentResponseUsageMetadata } from "@google/genai";
import { TOOLS, TOOLS_BY_NAME } from "./bookstore/tools";
import { TODAY } from "./bookstore/data";

const SYSTEM_PROMPT = `You are the customer support assistant for Paper Lantern Books, a fictional online bookstore.
Today's date is ${TODAY}.
Use the tools to look up books, orders and the return policy. Only state facts that come from tool results.
If you need an order ID and the customer has not given one, ask for it.
If a request is something the tools cannot do (for example cancelling an order or giving a discount), say you can't do that and suggest contacting support.
Keep answers short.`;

export type ToolCallRecord = { name: string; args: Record<string, unknown>; result: unknown };

export type AgentStep = {
  modelVersion?: string;
  latencyMs: number;
  usage?: GenerateContentResponseUsageMetadata;
  toolCalls: ToolCallRecord[];
};

export type AgentRun = {
  model: string;
  question: string;
  answer: string;
  steps: AgentStep[];
  error?: string;
};

export async function runAgent(apiKey: string, model: string, question: string, maxSteps = 5): Promise<AgentRun> {
  const ai = new GoogleGenAI({ apiKey, apiVersion: "v1beta" });
  const contents: Content[] = [{ role: "user", parts: [{ text: question }] }];
  const steps: AgentStep[] = [];

  for (let i = 0; i < maxSteps; i++) {
    const start = Date.now();
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ functionDeclarations: TOOLS.map((t) => t.declaration) }],
      },
    });

    const step: AgentStep = {
      modelVersion: response.modelVersion,
      latencyMs: Date.now() - start,
      usage: response.usageMetadata,
      toolCalls: [],
    };
    steps.push(step);

    const calls = response.functionCalls ?? [];
    if (calls.length === 0) {
      return { model, question, answer: response.text ?? "", steps };
    }

    // Keep the model's turn exactly as returned (it can include thought signatures)
    const modelTurn = response.candidates?.[0]?.content;
    if (modelTurn) contents.push(modelTurn);

    const responseParts: Part[] = calls.map((call) => {
      const name = call.name ?? "";
      const args = call.args ?? {};
      const tool = TOOLS_BY_NAME[name];
      const result = tool ? tool.execute(args) : { error: `Unknown tool: ${name}` };
      step.toolCalls.push({ name, args, result });
      return { functionResponse: { id: call.id, name, response: { result } } };
    });
    contents.push({ role: "user", parts: responseParts });
  }

  return { model, question, answer: "", steps, error: `Stopped after ${maxSteps} steps` };
}