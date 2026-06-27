"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Constellation from "@/components/Constellation";
import { DIMENSIONS, type ScoreKey } from "@/lib/dimensions";
import { samplePodcasts, sampleReading } from "@/lib/samples";

type Scores = Record<ScoreKey, number>;
type Consumed = { source: string; scores: Scores };

type Props = {
  // Onboarding seed shape, in DIMENSIONS order (length 8).
  seed: number[];
  bucketName: string;
  backHref: string;
};

export default function ConnectClient({ seed, bucketName, backHref }: Props) {
  const [items, setItems] = useState<Consumed[]>([]);
  const [busy, setBusy] = useState<null | "spotify" | "reading">(null);
  const [spotifyDone, setSpotifyDone] = useState(false);
  const [readingDone, setReadingDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Average consumed scores; epistemic_independence is computed across sources.
  const consumption = useMemo(() => {
    if (items.length === 0) return null;
    const distinct = new Set(
      items.map((i) => i.source.trim().toLowerCase())
    ).size;
    return DIMENSIONS.map((dim) => {
      if (dim.key === null) return Math.min(1, distinct / 4);
      const sum = items.reduce((acc, i) => acc + (i.scores[dim.key!] ?? 0), 0);
      return sum / items.length;
    });
  }, [items]);

  // Blend: consumption weighted equally with the seed.
  const displayed = useMemo(() => {
    if (!consumption) return seed;
    return seed.map((s, i) => (s + consumption[i]) / 2);
  }, [seed, consumption]);

  // One line on where consumption confirms the seed and where it diverges.
  const shiftLine = useMemo(() => {
    if (!consumption) return null;
    let confirm = "";
    let diverge = "";
    let dir: "up" | "down" = "up";
    let minDiff = Infinity;
    let maxDiff = -1;
    DIMENSIONS.forEach((dim, i) => {
      const diff = consumption[i] - seed[i];
      const abs = Math.abs(diff);
      if (abs < minDiff) {
        minDiff = abs;
        confirm = dim.name;
      }
      if (abs > maxDiff) {
        maxDiff = abs;
        diverge = dim.name;
        dir = diff >= 0 ? "up" : "down";
      }
    });
    return `Your consumption confirms ${confirm}, and pulls ${diverge} ${
      dir === "up" ? "upward" : "downward"
    } from the ${bucketName} seed.`;
  }, [consumption, seed, bucketName]);

  async function connect(kind: "spotify" | "reading") {
    setBusy(kind);
    setError(null);
    const list =
      kind === "spotify"
        ? samplePodcasts.map((p) => ({
            source: p.show,
            text: `${p.title}. From the podcast ${p.show}. ${p.description}`,
          }))
        : sampleReading.map((a) => ({
            source: a.source,
            text: `${a.title}\n\n${a.body}`,
          }));

    try {
      // Classify one at a time so the constellation visibly shifts per item.
      for (const it of list) {
        const res = await fetch("/api/classify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: it.text }),
        });
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        const data = await res.json();
        setItems((prev) => [...prev, { source: it.source, scores: data.scores }]);
      }
      if (kind === "spotify") setSpotifyDone(true);
      else setReadingDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(null);
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-16">
      <p className="text-[11px] uppercase tracking-[1.5px] text-white/30">
        Connect your consumption
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold leading-tight text-white/90">
        Now layer in what you actually take in
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">
        Onboarding gave you the shape the {bucketName} job assumes. Connect your
        real consumption to see how far that assumption is from what you feed
        your mind.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => connect("spotify")}
          disabled={busy !== null || spotifyDone}
          className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-left transition hover:border-white/20 disabled:opacity-50"
        >
          <div className="text-sm text-white/90">
            {spotifyDone
              ? "Spotify connected"
              : busy === "spotify"
                ? "Classifying podcasts..."
                : "Connect Spotify"}
          </div>
          <div className="mt-0.5 text-[11px] uppercase tracking-[0.5px] text-white/30">
            Podcasts and spoken audio, not music
          </div>
        </button>

        <button
          onClick={() => connect("reading")}
          disabled={busy !== null || readingDone}
          className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-left transition hover:border-white/20 disabled:opacity-50"
        >
          <div className="text-sm text-white/90">
            {readingDone
              ? "Reading connected"
              : busy === "reading"
                ? "Classifying articles..."
                : "Connect your reading"}
          </div>
          <div className="mt-0.5 text-[11px] uppercase tracking-[0.5px] text-white/30">
            Articles and long-form text
          </div>
        </button>
      </div>

      <div className="mt-10">
        <Constellation scores={displayed} />
        <p className="text-center text-sm text-white/40">
          {items.length === 0
            ? `Showing the ${bucketName} job seed. Connect a source to see it move.`
            : `Blending ${items.length} consumed item${
                items.length === 1 ? "" : "s"
              } with your job seed.`}
        </p>
      </div>

      {shiftLine && (
        <p className="mt-6 text-white/70">{shiftLine}</p>
      )}

      {error && <p className="mt-4 text-sm text-red-400">Error: {error}</p>}

      <Link
        href={backHref}
        className="mt-10 inline-block text-sm text-white/50 underline-offset-4 hover:text-white/80 hover:underline"
      >
        Back to your starting shape
      </Link>
    </main>
  );
}
