import Link from "next/link";
import { TOURS } from "@/lib/tours";

export default function Home() {
  return (
    <div>
      <header className="mb-10 max-w-3xl">
        <div className="text-[0.7rem] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
          Sampreeth Avvari · System Tours
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Production AI systems, walked through honestly
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-dim">
          These are interactive tours of systems I built and run at a dental implant company in New York, plus
          personal projects. The production code and data are private, so every tour rebuilds the experience with
          synthetic data: the flows, thresholds, failure stories, and architecture are real.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="https://sampreethavvari.github.io" className="pill active !py-2 text-xs">Portfolio ↗</a>
          <a href="https://github.com/SampreethAvvari" className="pill !py-2 text-xs">GitHub ↗</a>
          <a href="https://jobpilot-demo.pages.dev" className="pill !py-2 text-xs">JobPilot live demo ↗</a>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {TOURS.map((t) => (
          <Link
            key={t.slug}
            href={`/tours/${t.slug}`}
            className="glass block p-5 transition hover:-translate-y-1"
            style={{ "--accent": t.accent, "--accent-rgb": t.accentRgb } as React.CSSProperties}
          >
            <div className="text-[0.65rem] font-bold uppercase tracking-[0.18em]" style={{ color: t.accent }}>
              {t.kicker}
            </div>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight">{t.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-dim">{t.pitch.split(". ")[0]}.</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {t.metrics.slice(0, 2).map((m) => (
                <span key={m.label} className="rounded-full px-2.5 py-1 text-[0.68rem] font-bold" style={{ color: t.accent, background: `rgba(${t.accentRgb}, 0.1)` }}>
                  {m.value} {m.label.toLowerCase()}
                </span>
              ))}
            </div>
            <div className="mt-4 text-xs font-bold" style={{ color: t.accent }}>
              Take the tour → <span className="text-ink-faint font-semibold">{t.steps.length} steps</span>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-12 pb-4 text-center text-xs leading-relaxed text-ink-faint">
        Everything on this site uses synthetic data. No patient information, company code, prices, or internal
        documents appear anywhere. · Built by Sampreeth Avvari ·{" "}
        <a href="mailto:spa9659@nyu.edu" className="underline decoration-white/20 underline-offset-2">spa9659@nyu.edu</a>
      </footer>
    </div>
  );
}
