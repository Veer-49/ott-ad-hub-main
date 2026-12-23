import { ArrowRight } from "lucide-react";
import { comparison, mediaProfiles } from "./data";

export function WhyOtt() {
  return (
    <section
      id="why-ott"
      className="scroll-mt-24 border-y border-border bg-surface/40 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
          Episode 01 · The comparison
        </p>
        <h2 className="mt-2 max-w-3xl text-3xl uppercase sm:text-5xl">
          Digital vs traditional media: what works best for your campaign?
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
          From OTT and connected TV to television, radio, print and outdoor — every medium has a
          role. SmartAds brings them together to build a media mix around your audience, geography,
          budget and campaign objective.
        </p>
        <p className="mt-3 max-w-2xl text-sm font-semibold text-foreground">
          A balanced comparison across targeting, reach, measurement and campaign flexibility.
        </p>

        <p className="mt-12 text-xs font-bold uppercase tracking-[0.24em] text-primary">
          01 — Side-by-side comparison
        </p>

        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.55fr)_minmax(0,1.55fr)] bg-surface-2 text-[10px] font-bold uppercase tracking-widest sm:text-xs">
            <div className="p-3 sm:p-4">What matters</div>
            <div className="p-3 sm:p-4">
              <span className="block text-primary">OTT &amp; Digital</span>
              <span className="mt-1 block font-medium normal-case tracking-normal text-muted-foreground">
                Connected screens · Streaming · Online platforms
              </span>
            </div>
            <div className="p-3 sm:p-4">
              <span className="block">Traditional</span>
              <span className="mt-1 block font-medium normal-case tracking-normal text-muted-foreground">
                Television · Radio · Print · Outdoor
              </span>
            </div>
          </div>
          {comparison.map((r, i) => (
            <div
              key={r.metric}
              className={`grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.55fr)_minmax(0,1.55fr)] border-t border-border ${
                i % 2 ? "bg-background/40" : ""
              }`}
            >
              <div className="p-3 text-sm font-semibold sm:p-4">{r.metric}</div>
              <div className="p-3 text-sm text-foreground sm:p-4">{r.ott}</div>
              <div className="p-3 text-sm text-muted-foreground sm:p-4">{r.legacy}</div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xs font-bold uppercase tracking-[0.24em] text-primary">
          02 — Understand each medium
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {mediaProfiles.map((m) => (
            <div key={m.medium} className="glow-panel p-5">
              <h3 className="text-xl uppercase">{m.medium}</h3>
              <dl className="mt-4 space-y-3">
                {(
                  [
                    ["Reach", m.reach],
                    ["Targeting", m.targeting],
                    ["Measurement", m.measurement],
                    ["Flexibility", m.flexibility],
                  ] as const
                ).map(([label, val]) => (
                  <div key={label}>
                    <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Capabilities, targeting, measurement and inventory vary by platform, publisher, market and
          campaign.
        </p>

        <div className="glow-panel mt-12 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl uppercase sm:text-3xl">The right mix makes the difference</h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Combine digital precision with traditional reach. Let your campaign objective decide
              the media mix.
            </p>
          </div>
          <a
            href="#plan"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-105"
          >
            Build My Media Plan
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
