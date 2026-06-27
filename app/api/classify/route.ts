import { anthropic } from "@ai-sdk/anthropic";
import { generateObject } from "ai";
import { z } from "zod";

export const maxDuration = 30;

const score = z.number().min(0).max(1);

const schema = z.object({
  title: z.string(),
  source_domain: z.string(),
  est_read_minutes: z.number().int(),
  one_line: z.string(),
  scores: z.object({
    problem_framing: score,
    decomposition: score,
    evaluative_judgment: score,
    specification_clarity: score,
    synthesis: score,
    systems_mapping: score,
    contextual_transfer: score,
  }),
});

const system = `You score ONE article on how much cognitive work its structure invites from a reader. Score each dimension 0.0 to 1.0. problem_framing: how much it defines or reframes the problem. decomposition: how much it breaks a problem into parts. evaluative_judgment: how much it weighs competing claims and reaches a judgment. specification_clarity: how precisely it states criteria or what good looks like. synthesis: how much it integrates multiple ideas into something new. systems_mapping: how much it maps relationships or whole-system structure. contextual_transfer: how much it carries an idea across domains. Rules: format gates dimensions, a short brief cannot do synthesis or systems_mapping, so score those near zero when the structure leaves no room. Score what the structure demands of the reader, not the topic. one_line: max 12 words on what reading it exercises.`;

export async function POST(req: Request) {
  const { text } = await req.json();

  const { object } = await generateObject({
    model: anthropic("claude-sonnet-4-6"),
    schema,
    system,
    prompt: text,
  });

  return Response.json(object);
}
