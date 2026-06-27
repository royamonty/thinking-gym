"use client";

import { useState } from "react";
import { DIMENSIONS } from "@/lib/dimensions";

type Article = {
  title: string;
  source_domain: string;
  one_line: string;
};

type Props = {
  articles: Article[];
  // Averaged scores in DIMENSIONS order (length 8).
  scores: number[];
};

const LOG_KEY = "thinking-gym-reps";

type Stage = "idle" | "question" | "pushback" | "logged";

export default function RepSection({ articles, scores }: Props) {
  const [stage, setStage] = useState<Stage>("idle");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [weakKey, setWeakKey] = useState<string>("");
  const [weakName, setWeakName] = useState<string>("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [pushback, setPushback] = useState("");
  const [changed, setChanged] = useState<boolean | null>(null);

  // Lowest averaged score among the dimensions actually scored per article.
  function findWeakest() {
    let key = "";
    let name = "";
    let lowest = Infinity;
    DIMENSIONS.forEach((dim, i) => {
      if (dim.key === null) return; // skip computed epistemic_independence
      if (scores[i] < lowest) {
        lowest = scores[i];
        key = dim.key;
        name = dim.name;
      }
    });
    return { key, name };
  }

  async function start() {
    setError(null);
    setBusy(true);
    const { key, name } = findWeakest();
    setWeakKey(key);
    setWeakName(name);
    try {
      const res = await fetch("/api/rep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articles, weakest: key }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setQuestion(data.question);
      setAnswer("");
      setPushback("");
      setChanged(null);
      setStage("question");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function submitAnswer() {
    if (!answer.trim()) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/pushback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ articles, answer }),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();
      setPushback(data.pushback);
      setStage("pushback");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  function log(didChange: boolean) {
    const entry = { dimension: weakKey, changed: didChange, ts: Date.now() };
    try {
      const raw = localStorage.getItem(LOG_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      localStorage.setItem(LOG_KEY, JSON.stringify([...prev, entry]));
    } catch {
      // ignore storage failure
    }
    setChanged(didChange);
    setStage("logged");
  }

  if (articles.length === 0) {
    return (
      <section className="mt-10 border-t border-neutral-800 pt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Do one rep
        </h2>
        <p className="mt-2 text-neutral-400">
          Classify a few articles first — the rep is built from what you actually
          read.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-10 border-t border-neutral-800 pt-8">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
        Do one rep
      </h2>
      <p className="mt-2 text-neutral-400">
        Practice, don&apos;t just read. A question from your weakest dimension,
        then a reader who disagrees.
      </p>

      {stage === "idle" && (
        <button
          onClick={start}
          disabled={busy}
          className="mt-4 rounded-lg bg-neutral-100 px-4 py-2 font-medium text-neutral-900 transition hover:bg-white disabled:opacity-50"
        >
          {busy ? "Writing your rep…" : "Do one rep"}
        </button>
      )}

      {stage !== "idle" && (
        <div className="mt-5 space-y-5">
          <div>
            <div className="text-xs uppercase tracking-wide text-neutral-500">
              Exercising: {weakName}
            </div>
            <p className="mt-2 text-lg">{question}</p>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-neutral-500">
              Your answer (a sentence or two)
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={stage !== "question"}
              rows={2}
              className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-900 p-3 text-neutral-100 outline-none focus:border-neutral-500 disabled:opacity-60"
              placeholder="Take a position…"
            />
            {stage === "question" && (
              <button
                onClick={submitAnswer}
                disabled={busy || !answer.trim()}
                className="mt-3 rounded-lg bg-neutral-100 px-4 py-2 font-medium text-neutral-900 transition hover:bg-white disabled:opacity-50"
              >
                {busy ? "Reading you back…" : "Submit"}
              </button>
            )}
          </div>

          {pushback && (
            <div className="rounded-lg border border-neutral-700 bg-neutral-900/60 p-4">
              <div className="text-xs uppercase tracking-wide text-neutral-500">
                A reader who saw different sources
              </div>
              <p className="mt-2 text-neutral-200">{pushback}</p>
            </div>
          )}

          {stage === "pushback" && (
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => log(true)}
                className="rounded-lg border border-neutral-600 px-4 py-2 transition hover:border-neutral-400"
              >
                I changed my mind
              </button>
              <button
                onClick={() => log(false)}
                className="rounded-lg border border-neutral-600 px-4 py-2 transition hover:border-neutral-400"
              >
                I held my view
              </button>
            </div>
          )}

          {stage === "logged" && (
            <div className="space-y-3">
              <p className="text-neutral-300">
                Logged that you showed up{" "}
                {changed ? "and changed your mind" : "and held your view"} — not
                how well you thought.
              </p>
              <button
                onClick={() => setStage("idle")}
                className="text-sm text-neutral-500 underline-offset-4 hover:text-neutral-300 hover:underline"
              >
                Do another rep
              </button>
            </div>
          )}
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-400">Error: {error}</p>}
    </section>
  );
}
