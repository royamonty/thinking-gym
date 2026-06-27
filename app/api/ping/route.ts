import { anthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

export async function GET() {
  const { text } = await generateText({
    model: anthropic("claude-sonnet-4-6"),
    prompt: "reply with the single word: ready",
  });

  return Response.json({ text });
}
