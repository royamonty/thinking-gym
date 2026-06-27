// Role-bucket cognitive seeds for onboarding.
//
// All profiles are 8 values in the SAME fixed dimension order as
// lib/dimensions.ts:
//   [problem_framing, decomposition, evaluative_judgment, specification_clarity,
//    synthesis, epistemic_independence, systems_mapping, contextual_transfer]

export type DimensionVector = number[]; // length 8, each value 0..1

export type RoleBucket = {
  id: string;
  name: string;
  desc: string;
  // Whether the profile is sourced from real data (O*NET) or a placeholder.
  sourced: "onet" | "placeholder";
  profile: DimensionVector;
};

// Builder: derived from O*NET Software Developer ability ratings, normalized
// to 0..1, in the fixed dimension order above.
export const BUILDER_PROFILE: DimensionVector = [
  0.78, // problem_framing
  0.85, // decomposition
  0.7, // evaluative_judgment
  0.82, // specification_clarity
  0.72, // synthesis
  0.5, // epistemic_independence  <- the role's visible thin spot
  0.75, // systems_mapping
  0.58, // contextual_transfer
];

// Placeholder profiles for the other three roles. These are NOT sourced from
// O*NET; they exist so the four-role UI renders complete and selectable.
const STRATEGIST_PLACEHOLDER: DimensionVector = [
  0.82, 0.65, 0.8, 0.6, 0.78, 0.62, 0.88, 0.68,
];
const RESEARCHER_PLACEHOLDER: DimensionVector = [
  0.7, 0.72, 0.85, 0.62, 0.75, 0.88, 0.65, 0.72,
];
const CREATIVE_PLACEHOLDER: DimensionVector = [
  0.8, 0.5, 0.6, 0.55, 0.88, 0.62, 0.55, 0.85,
];

// The four role cards for Question 1. Builder is real; the rest are stubbed.
export const BUCKETS: RoleBucket[] = [
  {
    id: "builder",
    name: "Builder",
    desc: "Engineer, PM, or founder shipping products",
    sourced: "onet",
    profile: BUILDER_PROFILE,
  },
  {
    id: "strategist",
    name: "Strategist",
    desc: "Ops, consulting, or leadership",
    sourced: "placeholder",
    profile: STRATEGIST_PLACEHOLDER,
  },
  {
    id: "researcher",
    name: "Researcher",
    desc: "Analysis, science, or policy",
    sourced: "placeholder",
    profile: RESEARCHER_PLACEHOLDER,
  },
  {
    id: "creative",
    name: "Creative",
    desc: "Design, writing, or media",
    sourced: "placeholder",
    profile: CREATIVE_PLACEHOLDER,
  },
];

export function getBucket(id: string): RoleBucket | undefined {
  return BUCKETS.find((b) => b.id === id);
}

// Years-of-experience tiers. Each tier scales the seed by a fixed multiplier;
// 10+ can push slightly above the base but is capped at 1.0 per dimension.
export type YearsOption = { id: string; label: string; mult: number };

export const YEARS_OPTIONS: YearsOption[] = [
  { id: "0-2", label: "0 to 2 years", mult: 0.85 },
  { id: "3-5", label: "3 to 5 years", mult: 0.92 },
  { id: "6-10", label: "6 to 10 years", mult: 1.0 },
  { id: "10+", label: "10+ years", mult: 1.05 },
];

export function getYears(id: string): YearsOption | undefined {
  return YEARS_OPTIONS.find((y) => y.id === id);
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function scaleByExperience(
  profile: DimensionVector,
  yearsId: string
): DimensionVector {
  const m = getYears(yearsId)?.mult ?? 1.0;
  return profile.map((v) => clamp01(v * m));
}

// Convenience: the experience-scaled seed for a role bucket, ready to feed the
// constellation. Returns null for an unknown bucket id.
export function seedProfileForBucket(
  bucketId: string,
  yearsId: string
): DimensionVector | null {
  const bucket = getBucket(bucketId);
  if (!bucket) return null;
  return scaleByExperience(bucket.profile, yearsId);
}
