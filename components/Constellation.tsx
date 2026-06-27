"use client";

import { useState } from "react";
import { DIMENSIONS } from "@/lib/dimensions";

type Props = {
  // One averaged 0..1 score per dimension, in DIMENSIONS order (length 8).
  scores: number[];
};

const W = 640;
const H = 460;
const CX = W / 2;
const CY = H / 2;
const RX = 210;
const RY = 150;
const MIN_R = 6;
const MAX_R = 36;
const RING_R = 11;
const EMPTY_THRESHOLD = 0.15;

export default function Constellation({ scores }: Props) {
  const [active, setActive] = useState<number | null>(null);

  const nodes = DIMENSIONS.map((dim, i) => {
    const angle = (i / DIMENSIONS.length) * Math.PI * 2 - Math.PI / 2;
    const x = CX + RX * Math.cos(angle);
    const y = CY + RY * Math.sin(angle);
    const score = scores[i] ?? 0;
    return { ...dim, x, y, score, i };
  });

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Cognitive constellation"
    >
      <defs>
        <filter id="glow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* faint guide ellipse */}
      <ellipse
        cx={CX}
        cy={CY}
        rx={RX}
        ry={RY}
        fill="none"
        stroke="#2a2a2a"
        strokeWidth={1}
      />

      {nodes.map((n) => {
        const isEmpty = n.score < EMPTY_THRESHOLD;
        const r = MIN_R + n.score * (MAX_R - MIN_R);
        const dur = 6 + (n.i % 4) * 1.3;
        const delay = (n.i * 1.7) % 9;

        return (
          <g
            key={n.name}
            className="c-node"
            style={{
              animationDuration: `${dur}s`,
              animationDelay: `-${delay}s`,
              cursor: "pointer",
            }}
            onMouseEnter={() => setActive(n.i)}
            onMouseLeave={() => setActive((cur) => (cur === n.i ? null : cur))}
            onClick={() => setActive((cur) => (cur === n.i ? null : n.i))}
          >
            {/* generous invisible hit area */}
            <circle cx={n.x} cy={n.y} r={28} fill="transparent" />

            {isEmpty ? (
              <circle
                cx={n.x}
                cy={n.y}
                r={RING_R}
                fill="none"
                stroke={n.color}
                strokeWidth={1.5}
                strokeDasharray="3 4"
                opacity={0.6}
              />
            ) : (
              <>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={r}
                  fill={n.color}
                  opacity={0.28}
                  filter="url(#glow)"
                />
                <circle cx={n.x} cy={n.y} r={r} fill={n.color} opacity={0.92} />
              </>
            )}

            {active === n.i && (
              <Label x={n.x} y={n.y} text={n.name} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  const padX = 10;
  const charW = 7.2;
  const w = text.length * charW + padX * 2;
  const h = 26;
  const ly = y - 46;
  // keep label inside the viewBox horizontally
  const lx = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, x));
  return (
    <g style={{ pointerEvents: "none" }}>
      <rect
        x={lx - w / 2}
        y={ly - h / 2}
        width={w}
        height={h}
        rx={6}
        fill="#F4ECD8"
      />
      <text
        x={lx}
        y={ly + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={13}
        fontWeight={500}
        fill="#1a1a1a"
      >
        {text}
      </text>
    </g>
  );
}
