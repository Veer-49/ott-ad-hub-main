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
          OTT & digital vs TV, radio, print and outdoor
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
          No single medium wins everywhere. SmartAds plans across online and offline media together
          — so the mix is chosen for your audience, market and objective, not for the medium we
          sell.
        </p>

        <div className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.4fr)] bg-surface-2 text-[10px] font-bold uppercase tracking-widest sm:text-xs">
            <div className="p-3 sm:p-4">What matters</div>
            <div className="p-3 text-primary sm:p-4">OTT & Digital</div>
            <div className="p-3 text-muted-foreground sm:p-4">TV · Radio · Print · Outdoor</div>
          </div>
          {comparison.map((r, i) => (
            <div
              key={r.metric}
              className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.4fr)] border-t border-border ${
                i % 2 ? "bg-background/40" : ""
              }`}
            >
              <div className="p-3 text-sm font-semibold sm:p-4">{r.metric}</div>
              <div className="p-3 text-sm text-foreground sm:p-4">{r.ott}</div>
              <div className="p-3 text-sm text-muted-foreground sm:p-4">{r.legacy}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
      </div>
    </section>
  );
}
