import { Play, ArrowRight, TrendingUp } from "lucide-react";
import heroImg from "@/assets/hero-ott.jpg";

const marquee = [
  "3 Lakh+ media options",
  "10,000+ campaigns managed",
  "1K+ cities covered",
  "OTT · CTV · Digital",
  "TV · Radio · Print · Outdoor",
  "Online + offline, one plan",
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-[92svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Streaming devices playing premium OTT content across TV, mobile, tablet and laptop"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-fade-right)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-fade-bottom)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-4 pb-16 pt-32 sm:px-6 lg:pb-24">
        <div className="max-w-2xl">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="rounded-sm bg-primary px-2 py-1 text-primary-foreground">
              Series 2026
            </span>
            <span className="text-muted-foreground">
              OTT · CTV · Digital · TV · Radio · Print · Outdoor · India
            </span>
          </div>

          <h1 className="text-5xl uppercase sm:text-7xl lg:text-8xl">
            Your brand.
            <br />
            <span className="ember-text">Everywhere India watches.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg font-semibold leading-relaxed text-foreground sm:text-xl">
            Make your brand part of the content people love, the screens they trust, and the moments
            they remember.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            SmartAds connects your brand with India's leading OTT platforms, Connected TVs,
            television networks and digital media, alongside radio, print, cinema and outdoor
            advertising. One platform. Multiple touchpoints. Smarter media planning.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#plan"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4 fill-current" />
              Get My Free Media Plan
            </a>
            <a
              href="#platforms"
              className="inline-flex items-center gap-2 rounded-sm bg-secondary/80 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-secondary-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              <ArrowRight className="h-4 w-4" />
              Explore media options
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {[
              ["3 Lakh+", "media options"],
              ["10,000+", "campaigns managed"],
              ["2K+", "happy clients"],
              ["7 Lakh+", "unique users"],
              ["1K+", "cities covered"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-3xl text-foreground">{n}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-y border-border bg-background/70 py-3 backdrop-blur">
        <div className="flex items-center gap-8 overflow-hidden px-4">
          <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
          {marquee.map((m) => (
            <span
              key={m}
              className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
