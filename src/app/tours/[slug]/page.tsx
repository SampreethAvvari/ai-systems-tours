import Link from "next/link";
import { notFound } from "next/navigation";
import { TOURS } from "@/lib/tours";
import TourPlayer from "@/components/TourPlayer";
import Arch from "@/components/Arch";

export function generateStaticParams() {
  return TOURS.map((t) => ({ slug: t.slug }));
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) notFound();

  return (
    <div style={{ "--accent": tour.accent, "--accent-rgb": tour.accentRgb } as React.CSSProperties}>
      <nav className="mb-8 flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-ink-dim transition hover:text-ink">← All systems</Link>
        <a href="https://sampreethavvari.github.io" className="text-sm font-semibold text-ink-dim transition hover:text-ink">Portfolio ↗</a>
      </nav>

      <header className="mb-8">
        <div className="text-[0.7rem] font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>{tour.kicker}</div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-5xl">{tour.name}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-dim">{tour.pitch}</p>
      </header>

      <div className="mb-8 flex flex-wrap gap-3">
        {tour.metrics.map((m) => (
          <div key={m.label} className="glass-soft flex-1 basis-40 p-4">
            <div className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink-faint">{m.label}</div>
            <div className="mt-1 text-xl font-bold tracking-tight md:text-2xl" style={{ color: "var(--accent)" }}>{m.value}</div>
            {m.sub && <div className="mt-1 text-[0.7rem] text-ink-dim">{m.sub}</div>}
          </div>
        ))}
      </div>

      <section className="glass mb-8 p-5 md:p-7">
        <h2 className="mb-1 text-lg font-bold">The problem</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-dim">{tour.problem}</p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-lg font-bold">Walk through it</h2>
        <TourPlayer tour={tour} />
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-lg font-bold">How it fits together</h2>
        <Arch lanes={tour.architecture} />
      </section>

      <section className="glass mb-8 p-5 md:p-7">
        <h2 className="mb-1 text-lg font-bold">Where it landed</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-ink-dim">{tour.outcome}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tour.concepts.map((c) => (
            <span key={c} className="pill !cursor-default !py-1 !px-3 text-[0.7rem]">{c}</span>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {tour.stack.map((s) => (
            <span key={s} className="rounded-full bg-white/5 px-2.5 py-1 text-[0.68rem] font-semibold text-ink-faint">{s}</span>
          ))}
        </div>
        {tour.links && tour.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {tour.links.map((l) => (
              <a key={l.url} href={l.url} className="pill active !py-2 text-xs">{l.label} ↗</a>
            ))}
          </div>
        )}
      </section>

      <footer className="pb-6 text-center text-xs leading-relaxed text-ink-faint">
        Every name, number, transcript, and document in this tour is synthetic. The mechanisms, thresholds, and
        architecture are real; the production system and its data stay private.
      </footer>
    </div>
  );
}
