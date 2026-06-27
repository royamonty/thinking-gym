"use client";

import { useEffect, useState } from "react";

type Recommendation = { title: string; source: string; why: string };

type Props = {
  dimensionId: string;
  dimensionLabel: string;
  color: string;
};

export default function CurationSection({
  dimensionId,
  dimensionLabel,
  color,
}: Props) {
  const [recs, setRecs] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setRecs(null);
    setError(null);
    fetch("/api/curate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dimension: dimensionId, label: dimensionLabel }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setRecs(data.recommendations ?? []);
      })
      .catch((e) => {
        if (!cancelled)
          setError(e instanceof Error ? e.message : "Something went wrong");
      });
    return () => {
      cancelled = true;
    };
  }, [dimensionId, dimensionLabel]);

  return (
    <section className="mt-12 border-t border-white/[0.08] pt-8">
      <h3 className="font-display text-2xl font-medium">
        Where your reading goes next
      </h3>
      <p className="mt-1 text-sm text-white/40">
        For now this lives here. The aim is to place it inside the apps you
        already use.
      </p>

      <div className="mt-6 space-y-3">
        {!recs && !error && (
          <p className="text-sm text-white/40">
            Finding reading that builds {dimensionLabel}...
          </p>
        )}
        {error && (
          <p className="text-sm text-red-400">Could not load recommendations.</p>
        )}
        {recs &&
          recs.map((r, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              style={{ borderLeft: `3px solid ${color}` }}
            >
              <div className="text-[15px] font-medium text-[#EDE7DA]">
                {r.title}
              </div>
              <div className="mt-0.5 text-xs text-white/45">{r.source}</div>
              <div className="mt-2 text-sm text-white/60">{r.why}</div>
            </div>
          ))}
      </div>
    </section>
  );
}
