"use client";

import { useState } from "react";
import type { Tour } from "@/lib/types";
import MockScreen from "./MockScreen";

/** Guided step-through: numbered rail on the left, live mock screen on the right. */
export default function TourPlayer({ tour }: { tour: Tour }) {
  const [i, setI] = useState(0);
  const step = tour.steps[i];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,22rem)_1fr]">
      <div className="space-y-2">
        {tour.steps.map((s, j) => (
          <button
            key={j}
            onClick={() => setI(j)}
            className="block w-full rounded-xl border p-3.5 text-left transition"
            style={{
              borderColor: i === j ? "rgba(var(--accent-rgb),0.55)" : "rgba(255,255,255,0.07)",
              background: i === j ? "rgba(var(--accent-rgb),0.08)" : "rgba(255,255,255,0.02)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold"
                style={{
                  background: i === j ? "var(--accent)" : "rgba(255,255,255,0.08)",
                  color: i === j ? "#0b0b0c" : "var(--text-dim)",
                }}
              >
                {j + 1}
              </span>
              <span className={`text-sm font-bold ${i === j ? "" : "text-ink-dim"}`}>{s.title}</span>
            </div>
            {i === j && <p className="mt-2 text-xs leading-relaxed text-ink-dim">{s.body}</p>}
          </button>
        ))}

        <div className="flex gap-2 pt-1">
          <button className="pill !py-1.5 !px-4 text-xs disabled:opacity-30" disabled={i === 0} onClick={() => setI(i - 1)}>
            ← Back
          </button>
          <button
            className={`pill !py-1.5 !px-4 text-xs ${i < tour.steps.length - 1 ? "active" : ""} disabled:opacity-30`}
            disabled={i === tour.steps.length - 1}
            onClick={() => setI(i + 1)}
          >
            Next step →
          </button>
        </div>
      </div>

      <div className="min-w-0">
        <MockScreen screen={step.screen} />
      </div>
    </div>
  );
}
