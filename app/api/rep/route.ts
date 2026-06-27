import { anthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

export const maxDuration = 30;

const system = `Design ONE small thinking rep from what this person actually read. It must exercise the weak dimension given, depend on what THIS person read so it cannot be answered generically, be answerable in one or two sentences, and have a real edge, a judgment or a disagreement, never a summary. If the weak dimension is evaluative_judgment, point at two of their sources that could conflict and ask which to trust and why. Return just the question text, plain, no preamble.`;

export async function POST(req: Request) {
  const { articles, weakest } = await req.json();

  const prompt = `Weak dimension to exercise: ${weakest}

Articles this person read:
${(articles ?? [])
  .map(
    (a: { title: string; source_domain: string; one_line: string }, i: number) =>
      `${i + 1}. "${a.title}" (${a.source_domain}) — ${a.one_line}`
  )
  .join("\n")}`;

  const { text } = await generateText({
    model: anthropic("claude-sonnet-4-6"),
    system,
    prompt,
  });

  return Response.json({ question: text.trim() });
}
