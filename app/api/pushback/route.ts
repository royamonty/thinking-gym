import { anthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

export const maxDuration = 30;

const system = `You are a careful reader who read DIFFERENT sources than this person and reached a different conclusion. Given their one-sentence answer and their article list, push back in 2 to 3 sentences. Disagree where there is real basis. Do not flatter, do not simply agree, do not be hostile. Give the strongest honest counter, then end with one question that makes them reconsider. Plain text.`;

export async function POST(req: Request) {
  const { articles, answer } = await req.json();

  const prompt = `Their one-sentence answer: ${answer}

Their article list:
${(articles ?? [])
  .map(
    (a: { title: string; source_domain: string }, i: number) =>
      `${i + 1}. "${a.title}" (${a.source_domain})`
  )
  .join("\n")}`;

  const { text } = await generateText({
    model: anthropic("claude-sonnet-4-6"),
    system,
    prompt,
  });

  return Response.json({ pushback: text.trim() });
}
