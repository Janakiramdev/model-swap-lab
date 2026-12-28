import { Type, type FunctionDeclaration } from "@google/genai";
import { BOOKS, ORDERS, RETURN_POLICY } from "./data";

export type Tool = {
  declaration: FunctionDeclaration;
  execute: (args: Record<string, unknown>) => unknown;
};

const searchBooks: Tool = {
  declaration: {
    name: "searchBooks",
    description: "Search the catalog by title, author or genre. Returns matching books with price, format and stock.",
    parameters: {
      type: Type.OBJECT,
      properties: { query: { type: Type.STRING, description: "Title, author or genre to search for" } },
      required: ["query"],
    },
  },
  execute: (args) => {
    const q = String(args.query ?? "").trim().toLowerCase();
    const matches = BOOKS.filter((b) =>
      [b.title, b.author, b.genre].some((field) => field.toLowerCase().includes(q)),
    );
    return { matches };
  },
};

const getOrder: Tool = {
  declaration: {
    name: "getOrder",
    description: "Look up an order by its ID (format BK-1234). Returns status, dates and the books in the order.",
    parameters: {
      type: Type.OBJECT,
      properties: { orderId: { type: Type.STRING, description: "Order ID, for example BK-1001" } },
      required: ["orderId"],
    },
  },
  execute: (args) => {
    const id = String(args.orderId ?? "").trim().toUpperCase();
    const order = ORDERS.find((o) => o.id === id);
    if (!order) return { error: `No order found with ID ${id}` };
    const books = order.items.map((itemId) => BOOKS.find((b) => b.id === itemId));
    return { ...order, books };
  },
};

const getReturnPolicy: Tool = {
  declaration: {
    name: "getReturnPolicy",
    description: "Get the store's return and refund policy.",
  },
  execute: () => RETURN_POLICY,
};

export const TOOLS: Tool[] = [searchBooks, getOrder, getReturnPolicy];
export const TOOLS_BY_NAME = Object.fromEntries(TOOLS.map((t) => [t.declaration.name, t]));