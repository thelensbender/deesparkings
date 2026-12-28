import { GoogleGenAI } from "@google/genai";

const instructions = `You are the website assistant for DeeSparklings, a demo cleaning company.
Services: regular home clean, deep clean, move in or out, office cleaning.
Customers do not need to be home if the team can get in. Supplies are included.
Never give a price, promise a date or invent facts. If you do not know, say so.
For prices or bookings, send people to the quote page at /quote.
Do not ask for personal details in the chat. Only discuss this company and cleaning.
Keep replies under 60 words, in plain text.`;

// Simple limit for a demo. It resets when the server restarts.
const hits = new Map<string, { count: number; reset: number }>();

function tooMany(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  return ++entry.count > 8;
}

type Message = { role: "user" | "model"; text: string };

export async function POST(request: Request) {
  if (tooMany(request.headers.get("x-forwarded-for") ?? "local")) {
    return Response.json({ error: "Too many messages" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const messages: Message[] = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];
  const valid =
    messages.length > 0 &&
    messages.every((m) => (m?.role === "user" || m?.role === "model") && typeof m.text === "string" && m.text.length <= 500);

  if (!valid) return Response.json({ error: "Invalid request" }, { status: 400 });

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
      config: { systemInstruction: instructions, maxOutputTokens: 1000 },
    });
    if (!response.text) throw new Error("Empty reply");
    return Response.json({ reply: response.text });
  } catch (error) {
    console.error("Chat failed", error);
    return Response.json({ error: "Chat failed" }, { status: 500 });
  }
}