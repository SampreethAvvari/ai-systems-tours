import type { Screen } from "@/lib/types";

const toneColor = (t?: string) =>
  t === "good" ? "#34D399" : t === "bad" ? "#F87171" : t === "warn" ? "#F5A524" : "var(--text-dim)";

/** Renders one mock screen state. Pure presentation; all data is synthetic. */
export default function MockScreen({ screen }: { screen: Screen }) {
  return (
    <div className="glass-soft overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[0.7rem] font-semibold text-ink-faint">
          {"title" in screen ? screen.title : screen.kind === "search" ? "Search" : screen.kind === "chat" ? "Agent" : "Demo"}
        </span>
        <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-ink-faint">
          synthetic data
        </span>
      </div>

      <div className="p-4 md:p-5">
        {screen.kind === "table" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  {screen.headers.map((h) => (
                    <th key={h} className="pb-2 pr-4 text-left text-[0.68rem] font-bold uppercase tracking-wider text-ink-faint">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {screen.rows.map((row, i) => (
                  <tr key={i} className="border-t border-white/5">
                    {row.map((cell, j) => (
                      <td key={j} className="py-2 pr-4">
                        {typeof cell === "string" ? (
                          <span className="text-ink-dim">{cell}</span>
                        ) : (
                          <span className="font-semibold" style={{ color: toneColor(cell.tone) }}>{cell.text}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {screen.kind === "report" && (
          <div className="space-y-2.5">
            {screen.subtitle && <div className="text-xs text-ink-faint">{screen.subtitle}</div>}
            {screen.sections.map((s) => (
              <div key={s.name} className="rounded-lg bg-white/[0.04] p-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-bold">{s.name}</span>
                  {s.score != null && (
                    <span className="text-sm font-bold tabular-nums" style={{ color: toneColor(s.tone) }}>
                      {s.score}{s.max ? `/${s.max}` : ""}
                    </span>
                  )}
                </div>
                {s.score != null && s.max != null && (
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full" style={{ width: `${(s.score / s.max) * 100}%`, background: toneColor(s.tone) }} />
                  </div>
                )}
                <p className="mt-1.5 text-xs leading-relaxed text-ink-dim">{s.note}</p>
              </div>
            ))}
          </div>
        )}

        {screen.kind === "search" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm">
              <span className="text-ink-faint">⌕</span>
              <span>{screen.query}</span>
            </div>
            <div className="rounded-xl bg-white/[0.04] p-4 text-sm leading-relaxed text-ink-dim">{screen.answer}</div>
            <div className="grid gap-2 sm:grid-cols-2">
              {screen.citations.map((c, i) => (
                <div key={i} className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                  <div className="text-[0.7rem] font-bold" style={{ color: "var(--accent)" }}>{c.doc}</div>
                  <div className="mt-1 text-[0.72rem] leading-relaxed text-ink-faint">{c.snippet}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen.kind === "upload" && (
          <div className="space-y-3">
            <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.03] p-5 text-center">
              <div className="text-sm font-semibold">{screen.filename}</div>
              <div className="mt-1 text-xs text-ink-faint">{screen.stage}</div>
              <div className="mx-auto mt-3 h-1.5 max-w-sm overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full transition-all" style={{ width: `${screen.progress}%`, background: "var(--accent)" }} />
              </div>
            </div>
            {screen.verdict && (
              <div className="rounded-xl bg-white/[0.04] p-4">
                <div className="text-sm font-bold" style={{ color: toneColor(screen.verdict.tone) }}>{screen.verdict.label}</div>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {screen.verdict.details.map((d) => (
                    <div key={d.name} className="flex justify-between rounded bg-white/[0.03] px-2.5 py-1.5 text-xs">
                      <span className="text-ink-dim">{d.name}</span>
                      <span className="font-semibold tabular-nums" style={{ color: toneColor(d.tone) }}>{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {screen.kind === "cards" && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {screen.cards.map((c) => (
              <div
                key={c.name}
                className="rounded-xl border p-3.5"
                style={{
                  borderColor: c.highlight ? "rgba(var(--accent-rgb),0.5)" : "rgba(255,255,255,0.08)",
                  background: c.highlight ? "rgba(var(--accent-rgb),0.07)" : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{c.name}</span>
                  {c.badge && (
                    <span className="rounded-full px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider" style={{ color: "var(--accent)", background: "rgba(var(--accent-rgb),0.12)" }}>
                      {c.badge}
                    </span>
                  )}
                </div>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-dim">
                  {c.lines.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {screen.kind === "bars" && (
          <div className="space-y-2.5">
            {screen.bars.map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-ink-dim">{b.label}</span>
                  <span className="font-semibold tabular-nums" style={{ color: toneColor(b.tone) }}>
                    {b.value.toLocaleString()}{screen.unit ?? ""}
                  </span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${Math.min(100, (b.value / b.max) * 100)}%`, background: toneColor(b.tone ?? "good") }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {screen.kind === "terminal" && (
          <div className="mono rounded-lg bg-black/60 p-4 text-[0.78rem] leading-relaxed">
            {screen.lines.map((l, i) => (
              <div key={i} className={l.startsWith("$") ? "text-emerald-300" : "text-ink-dim"}>{l}</div>
            ))}
          </div>
        )}

        {screen.kind === "chat" && (
          <div className="space-y-2.5">
            {screen.messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className="max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed"
                  style={
                    m.from === "user"
                      ? { background: "rgba(var(--accent-rgb),0.18)", color: "var(--text)" }
                      : { background: "rgba(255,255,255,0.06)", color: "var(--text-dim)" }
                  }
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
