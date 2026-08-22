/** Architecture as swim lanes: honest boxes, no fake complexity. */
export default function Arch({ lanes }: { lanes: { lane: string; items: string[] }[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
      {lanes.map((l, i) => (
        <div key={l.lane} className="glass-soft p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid h-5 w-5 place-items-center rounded-full text-[0.65rem] font-bold" style={{ background: "rgba(var(--accent-rgb),0.15)", color: "var(--accent)" }}>
              {i + 1}
            </span>
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-faint">{l.lane}</span>
          </div>
          <ul className="space-y-1.5">
            {l.items.map((it) => (
              <li key={it} className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-xs leading-snug text-ink-dim">
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
