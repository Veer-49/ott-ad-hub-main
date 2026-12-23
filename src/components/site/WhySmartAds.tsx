import { whyUs } from "./data";
import { ArrowRight, Sparkles } from "lucide-react";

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
            <h2 className="mt-2 text-3xl uppercase sm:text-5xl">Why brands choose SmartAds</h2>
            <p className="mt-1 text-lg font-semibold text-foreground">
              One media partner. Every major advertising channel.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              SmartAds is an integrated media planning and buying partner. We bring OTT, CTV,
              digital video, television, radio, print and outdoor together under one strategy —
              helping brands reach the right audiences, across the right channels, with a media mix
              built around their objectives.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              Our reach at a glance
            </p>
            <div className="mt-3 grid grid-cols-2 gap-4">
              {[
                ["3 Lakh+", "media options"],
                ["10,000+", "campaigns managed"],
                ["2K+", "clients served"],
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
            {whyUs.map((w, i) => (
              <div
                key={w.title}
                className="glow-panel p-5 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 text-xl uppercase">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glow-panel mt-12 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl uppercase sm:text-3xl">
              The right media mix starts with the right strategy
            </h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Tell us your campaign objective and target market. Let's build a media plan that works
              across channels.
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
