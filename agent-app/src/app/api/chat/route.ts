import { NextResponse } from "next/server";
import { chatWithDeepSeek } from "@/lib/deepseek";
import { retrieve } from "@/lib/rag";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "message required" }, { status: 400 });
    }

    const chunks = await retrieve(message, 5);
    const context = chunks.map((c) => `[${c.source}]\n${c.content}`).join("\n\n");

    const system = process.env.SYSTEM_PROMPT || "You are a helpful assistant.";
    const groundedSystem = chunks.length
      ? `${system}\n\nUse ONLY the context below to answer. If the answer is not in the context, say: "I don't have that information in my current training data."\n\nCONTEXT:\n${context}`
      : system;

    const answer = await chatWithDeepSeek([
      { role: "system", content: groundedSystem },
      { role: "user", content: message },
    ]);

    const sources = [...new Set(chunks.map((c) => c.source))];
    return NextResponse.json({ answer, sources });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
