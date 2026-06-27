import { anthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

export const maxDuration = 30;

type Recommendation = { title: string; source: string; why: string };

// Pull a JSON array out of the model text, tolerating code fences or prose.
function parseRecommendations(text: string): Recommendation[] {
  const fenced = text.replace(/```json|```/g, "").trim();
  const start = fenced.indexOf("[");
  const end = fenced.lastIndexOf("]");
  const slice = start >= 0 && end > start ? fenced.slice(start, end + 1) : fenced;
  const parsed = JSON.parse(slice);
  if (!Array.isArray(parsed)) throw new Error("not an array");
  return parsed.slice(0, 3).map((r) => ({
    title: String(r.title ?? ""),
    source: String(r.source ?? ""),
    why: String(r.why ?? ""),
  }));
}

export async function POST(req: Request) {
  const { dimension, label } = await req.json();
  const isEpistemic = dimension === "epistemic_independence";

  const epistemicRule = isEpistemic
    ? " This dimension is epistemic_independence. Every pick MUST come from viewpoints different from mainstream tech reading: heterodox, cross-disciplinary, contrarian, or outside the Silicon Valley canon. Each why-line must explicitly say it offers a viewpoint different from mainstream tech reading."
    : "";

  const system = `You recommend specific things to read or listen to that build a single thinking dimension in the reader. Recommend real, findable books, essays, or podcasts. Return ONLY a JSON array of exactly 3 objects, each with keys "title", "source", and "why". "source" is the author, publication, or show. "why" is one short line (under 20 words) on how it builds the named dimension.${epistemicRule} Do not grade or assess the reader. No preamble, no code fences, JSON only.`;

  const prompt = `Dimension to build: ${label} (${dimension}). Give 3 recommendations.`;

  const { text } = await generateText({
    model: anthropic("claude-sonnet-4-6"),
    system,
    prompt,
  });

  try {
    const recommendations = parseRecommendations(text);
    return Response.json({ recommendations });
  } catch {
    return Response.json(
      { error: "Could not parse recommendations", raw: text },
      { status: 502 }
    );
  }
}
