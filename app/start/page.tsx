"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Constellation from "@/components/Constellation";
import CurationSection from "@/components/CurationSection";
import { DIMENSIONS } from "@/lib/dimensions";
import { BUCKETS, YEARS_OPTIONS, seedProfileForBucket } from "@/lib/onet";

const CREAM = "#EDE7DA";

// Light-signal questions. `dim` is an index into DIMENSIONS.
const enjoyOptions = [
  { label: "Spotting patterns others miss", dim: 6 },
  { label: "Making calls with incomplete info", dim: 2 },
  { label: "Breaking complex things into steps", dim: 1 },
  { label: "Connecting ideas across fields", dim: 7 },
  { label: "Questioning received wisdom", dim: 5 },
  { label: "Defining what the real problem is", dim: 0 },
  { label: "Communicating with precision", dim: 3 },
];

const struggleOptions = [
  { label: "Knowing when I am in an echo chamber", dim: 5 },
  { label: "Seeing the full picture before acting", dim: 6 },
  { label: "Figuring out what the real problem is", dim: 0 },
  { label: "Making good decisions under uncertainty", dim: 2 },
  { label: "Being precise enough that others can act", dim: 3 },
  { label: "Applying what I learn to new contexts", dim: 7 },
  { label: "Pulling insights from very different fields", dim: 4 },
  { label: "Breaking problems down before solving", dim: 1 },
];

type Step = 1 | 2 | 3 | "result";

export default function Start() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [role, setRole] = useState<string | null>(null);
  const [yearsId, setYearsId] = useState<string | null>(null);
  const [enjoy, setEnjoy] = useState<number[]>([]);
  const [struggle, setStruggle] = useState<number[]>([]);

  function toggle(
    arr: number[],
    set: (v: number[]) => void,
    i: number,
    max: number
  ) {
    if (arr.includes(i)) set(arr.filter((x) => x !== i));
    else if (arr.length < max) set([...arr, i]);
  }

  // Estimate: the role+years seed, nudged slightly by the light signals.
  const estimate = useMemo(() => {
    const seed =
      role && yearsId ? seedProfileForBucket(role, yearsId) : null;
    if (!seed) return new Array(8).fill(0);
    const out = [...seed];
    enjoy.forEach((i) => {
      const d = enjoyOptions[i].dim;
      out[d] = Math.min(1, out[d] + 0.04);
    });
    struggle.forEach((i) => {
      const d = struggleOptions[i].dim;
      out[d] = Math.max(0, out[d] - 0.05);
    });
    return out;
  }, [role, yearsId, enjoy, struggle]);

  // One or two thinnest dimensions of the estimate.
  const thinnest = useMemo(() => {
    return DIMENSIONS.map((dim, i) => ({ dim, value: estimate[i] }))
      .sort((a, b) => a.value - b.value)
      .slice(0, 2);
  }, [estimate]);

  const activeDots: Step[] = [1, 2, 3];

  return (
    <main
      className="mx-auto min-h-screen max-w-xl px-6 py-16"
      style={{ color: CREAM }}
    >
      {/* progress */}
      {step !== "result" && (
        <div className="mb-10 flex items-center gap-1.5">
          {activeDots.map((d) => (
            <span
              key={d}
              className="h-[5px] rounded-full transition-all duration-300"
              style={{
                width: d === step ? 22 : 6,
                background: d === step ? CREAM : "rgba(237,231,218,0.25)",
              }}
            />
          ))}
        </div>
      )}

      {/* Step 1: role + years */}
      {step === 1 && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-white/30">
            1 of 3
          </p>
          <h2 className="font-display mt-1 text-3xl font-medium leading-tight">
            What best describes your work?
          </h2>
          <p className="mt-1 text-sm text-white/50">
            Choose the role that fits most closely, then your experience.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-2">
            {BUCKETS.map((b) => {
              const sel = role === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setRole(b.id)}
                  className="rounded-xl border p-4 text-left transition"
                  style={{
                    borderColor: sel ? CREAM : "rgba(237,231,218,0.14)",
                    background: sel
                      ? "rgba(237,231,218,0.06)"
                      : "rgba(255,255,255,0.02)",
                  }}
                >
                  <div className="text-[15px] font-medium">{b.name}</div>
                  <div className="mt-0.5 text-xs text-white/45">{b.desc}</div>
                </button>
              );
            })}
          </div>

          <p className="mt-7 text-[11px] uppercase tracking-[0.12em] text-white/30">
            Years of experience
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {YEARS_OPTIONS.map((y) => {
              const sel = yearsId === y.id;
              return (
                <button
                  key={y.id}
                  onClick={() => setYearsId(y.id)}
                  className="rounded-full border px-4 py-2 text-sm transition"
                  style={{
                    borderColor: sel ? "transparent" : "rgba(237,231,218,0.18)",
                    background: sel ? CREAM : "transparent",
                    color: sel ? "#0B0B11" : "rgba(237,231,218,0.7)",
                  }}
                >
                  {y.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!role || !yearsId}
            className="mt-9 rounded-lg px-6 py-3 text-sm font-medium transition disabled:opacity-30"
            style={{ background: CREAM, color: "#0B0B11" }}
          >
            Continue
          </button>
        </div>
      )}

      {/* Step 2: enjoy */}
      {step === 2 && (
        <PillStep
          eyebrow="2 of 3"
          title="What do you enjoy most about your work?"
          sub="Pick up to 2. This is a light signal, not the main read."
          options={enjoyOptions}
          selected={enjoy}
          onToggle={(i) => toggle(enjoy, setEnjoy, i, 2)}
          ctaLabel="Continue"
          onCta={() => setStep(3)}
        />
      )}

      {/* Step 3: struggle */}
      {step === 3 && (
        <PillStep
          eyebrow="3 of 3"
          title="Where do you struggle most?"
          sub="Pick up to 3. This is a light signal, not the main read."
          options={struggleOptions}
          selected={struggle}
          onToggle={(i) => toggle(struggle, setStruggle, i, 3)}
          ctaLabel="See my estimated shape"
          onCta={() => setStep("result")}
        />
      )}

      {/* Result */}
      {step === "result" && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-white/30">
            Your estimated shape
          </p>
          <h2 className="font-display mt-1 text-3xl font-medium leading-tight">
            Based on your work, here is the thinking it has likely been training.
          </h2>
          <p className="mt-2 text-sm text-white/50">
            This is an estimate from your role and experience. It assumes you are
            good at your job.
          </p>

          <div className="mt-8">
            <Constellation scores={estimate} />
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-[15px] leading-relaxed" style={{ color: CREAM }}>
              The thinnest parts of this estimate are{" "}
              <span style={{ color: thinnest[0].dim.color }}>
                {thinnest[0].dim.name}
              </span>{" "}
              ({thinnest[0].dim.blurb}) and{" "}
              <span style={{ color: thinnest[1].dim.color }}>
                {thinnest[1].dim.name}
              </span>{" "}
              ({thinnest[1].dim.blurb}). Those are areas worth developing.
            </p>
            <p className="text-sm text-white/50">
              Connect what you read and listen to for a more accurate read.
            </p>
          </div>

          <div
            className="mt-7 rounded-xl border p-5"
            style={{
              borderColor: "rgba(237,231,218,0.14)",
              background: "rgba(255,255,255,0.02)",
            }}
          >
            <button
              onClick={() =>
                router.push(`/connect?bucket=${role}&years=${yearsId}`)
              }
              className="rounded-lg px-6 py-3 text-sm font-medium transition"
              style={{ background: CREAM, color: "#0B0B11" }}
            >
              Connect Spotify and your reading
            </button>
            <p className="mt-3 text-xs text-white/40">
              Spotify here means podcasts and spoken audio, not music.
            </p>
            <div className="mt-4">
              <Link
                href="/"
                className="text-sm text-white/40 underline-offset-4 hover:text-white/70 hover:underline"
              >
                Skip for now
              </Link>
            </div>
          </div>

          <CurationSection
            dimensionId={thinnest[0].dim.id}
            dimensionLabel={thinnest[0].dim.name}
            color={thinnest[0].dim.color}
          />
        </div>
      )}
    </main>
  );
}

function PillStep({
  eyebrow,
  title,
  sub,
  options,
  selected,
  onToggle,
  ctaLabel,
  onCta,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  options: { label: string; dim: number }[];
  selected: number[];
  onToggle: (i: number) => void;
  ctaLabel: string;
  onCta: () => void;
}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.12em] text-white/30">
        {eyebrow}
      </p>
      <h2 className="font-display mt-1 text-3xl font-medium leading-tight">
        {title}
      </h2>
      <p className="mt-1 text-sm text-white/50">{sub}</p>

      <div className="mt-7 flex flex-wrap gap-2">
        {options.map((opt, i) => {
          const sel = selected.includes(i);
          const color = DIMENSIONS[opt.dim].color;
          return (
            <button
              key={opt.label}
              onClick={() => onToggle(i)}
              className="rounded-full border px-4 py-2 text-sm transition"
              style={{
                borderColor: sel ? "transparent" : "rgba(237,231,218,0.18)",
                background: sel ? color : "transparent",
                color: sel ? "#fff" : "rgba(237,231,218,0.7)",
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <button
        onClick={onCta}
        disabled={selected.length === 0}
        className="mt-9 rounded-lg px-6 py-3 text-sm font-medium transition disabled:opacity-30"
        style={{ background: CREAM, color: "#0B0B11" }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}
