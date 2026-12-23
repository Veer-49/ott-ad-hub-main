import { caseStudies } from "./data";
import { ArrowRight, PlayCircle } from "lucide-react";

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
          From the SmartAds campaign desk
        </p>
        <h2 className="mt-2 text-3xl uppercase sm:text-5xl">Case studies</h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Every campaign starts with a different challenge. Explore how an integrated media strategy
          can bring together OTT, digital, television, radio, print and outdoor to reach the right
          audience.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <article key={cs.tag} className="tile group flex flex-col p-5">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                  {String(i + 1).padStart(2, "0")} · {cs.tag}
                </span>
                <span className="font-display text-4xl text-foreground/25">{i + 1}</span>
              </div>
              <h3 className="mt-4 text-2xl uppercase">{cs.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cs.result}</p>

              <div className="mt-5 space-y-3 border-t border-border pt-4 text-xs">
                <div>
                  <span className="font-bold uppercase tracking-wider text-primary">
                    Media mix:
                  </span>{" "}
                  <span className="text-muted-foreground">{cs.stats.join(" · ")}</span>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-primary">
                    SmartAds capabilities:
                  </span>{" "}
                  <span className="text-muted-foreground">{cs.capabilities}</span>
                </div>
                <div>
                  <span className="font-bold uppercase tracking-wider text-primary">
                    Campaign objective:
                  </span>{" "}
                  <span className="text-muted-foreground">{cs.objective}</span>
                </div>
              </div>

              <a
                href="#plan"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground transition-colors hover:text-primary"
              >
                <PlayCircle className="h-4 w-4" /> Plan something like this
              </a>
            </article>
          ))}
        </div>

        <div className="glow-panel mt-12 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl uppercase sm:text-3xl">Let's plan your next campaign</h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Tell us your brand, target market and campaign objective. SmartAds will help you
              identify the right media mix.
            </p>
          </div>
          <a
            href="#plan"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-105"
          >
            Plan Your Campaign
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
