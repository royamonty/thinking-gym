// The 7 dimensions scored per-article by the classify route.
export type ScoreKey =
  | "problem_framing"
  | "decomposition"
  | "evaluative_judgment"
  | "specification_clarity"
  | "synthesis"
  | "systems_mapping"
  | "contextual_transfer";

export type DimensionDef = {
  // Canonical snake_case id, stable across all eight dimensions.
  id: string;
  name: string;
  short: string;
  color: string;
  // Plain-language description of what the dimension is.
  blurb: string;
  // The classify-route score key, or null for the computed dimension.
  key: ScoreKey | null;
};

// Fixed order and colors for the eight constellation nodes.
// Epistemic Independence (index 5) is computed in code, not scored per article.
export const DIMENSIONS: DimensionDef[] = [
  {
    id: "problem_framing",
    name: "Problem Framing",
    short: "PF",
    color: "#D85A30",
    blurb: "naming the real problem before solving it",
    key: "problem_framing",
  },
  {
    id: "decomposition",
    name: "Decomposition & Delegation",
    short: "DC",
    color: "#1D9E75",
    blurb: "breaking a problem into parts you can hand off",
    key: "decomposition",
  },
  {
    id: "evaluative_judgment",
    name: "Evaluative Judgment",
    short: "EJ",
    color: "#7F77DD",
    blurb: "weighing competing claims and making the call",
    key: "evaluative_judgment",
  },
  {
    id: "specification_clarity",
    name: "Specification Clarity",
    short: "SC",
    color: "#E24B4A",
    blurb: "stating precisely what good looks like",
    key: "specification_clarity",
  },
  {
    id: "synthesis",
    name: "Synthesis & Integration",
    short: "SY",
    color: "#EF9F27",
    blurb: "combining ideas into something new",
    key: "synthesis",
  },
  {
    id: "epistemic_independence",
    name: "Epistemic Independence",
    short: "EI",
    color: "#378ADD",
    blurb: "forming your own view instead of absorbing the consensus",
    key: null,
  },
  {
    id: "systems_mapping",
    name: "Systems Mapping",
    short: "SM",
    color: "#888780",
    blurb: "seeing how the parts of a system affect each other",
    key: "systems_mapping",
  },
  {
    id: "contextual_transfer",
    name: "Contextual Transfer",
    short: "CT",
    color: "#639922",
    blurb: "carrying an idea from one field into another",
    key: "contextual_transfer",
  },
];
