import { whyUs } from "./data";
import { Sparkles } from "lucide-react";

export function WhySmartAds() {
  return (
    <section
      id="why-smartads"
      className="scroll-mt-24 border-y border-border bg-surface/40 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
              Original series
            </p>
            <h2 className="mt-2 text-3xl uppercase sm:text-5xl">
              Why brands choose SmartAds for OTT & digital media planning
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              SmartAds is a media buying and advertising platform — not a single-medium shop. We
              plan and buy across OTT, CTV, digital video, television, radio, print and outdoor, so
              your campaign gets the right mix for the audience you want to reach.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["3 Lakh+", "media options"],
                ["10,000+", "campaigns managed"],
                ["2K+", "happy clients"],
                ["1K+", "cities covered"],
              ].map(([n, l]) => (
                <div key={l} className="glow-panel p-4">
                  <div className="font-display text-3xl ember-text">{n}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((w) => (
              <div
                key={w.title}
                className="glow-panel p-5 transition-colors hover:border-primary/50"
              >
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="mt-3 text-xl uppercase">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
