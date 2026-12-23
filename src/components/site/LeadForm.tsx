import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { rateCardYear } from "./data";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email").max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{8,15}$/, "Enter a valid phone number"),
  company: z.string().trim().min(2, "Please enter your brand name").max(120, "Too long"),
  budget: z.string().min(1, "Select a monthly budget"),
  duration: z.string().min(1, "Select a campaign duration"),
  cities: z.string().trim().max(200, "Please keep it under 200 characters").optional(),
  audience: z.string().trim().max(200, "Please keep it under 200 characters").optional(),
  goal: z.string().trim().max(500, "Please keep it under 500 characters").optional(),
});

type FormValues = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormValues, string>>;

const budgets = ["₹50,000 – ₹2 Lakh", "₹2 Lakh – ₹10 Lakh", "₹10 Lakh – ₹50 Lakh", "₹50 Lakh+"];

const durations = ["2 Weeks", "4 Weeks", "8 Weeks", "3 Months", "6 Months+", "Ongoing"];

const mediaOptions = [
  "OTT / Connected TV",
  "YouTube & Digital Video",
  "Digital Display & Native",
  "Audio Advertising",
  "Social Media",
  "Programmatic & Performance",
  "Television",
  "Radio",
  "Print",
  "Outdoor",
  "Not Sure — Recommend the Right Mix",
];

const perks = [
  "Platform-wise media rates: indicative rate benchmarks and media options for your category.",
  "City & language strategy: a targeting blueprint based on your priority markets and audience.",
  "Campaign budget breakdown: suggested media allocation across relevant channels.",
  "Creative recommendations: sample creative directions for OTT, digital and other selected media.",
  `Free India Media Rate Card ${rateCardYear}: a reference guide to advertising costs across media.`,
];

export function LeadForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaSel, setMediaSel] = useState<string[]>([]);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (mediaRef.current && !mediaRef.current.contains(e.target as Node)) {
        setMediaOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const toggleMedia = (m: string, checked: boolean) =>
    setMediaSel((prev) => (checked ? [...prev, m] : prev.filter((x) => x !== m)));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      company: String(fd.get("company") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      duration: String(fd.get("duration") ?? ""),
      cities: String(fd.get("cities") ?? ""),
      audience: String(fd.get("audience") ?? ""),
      goal: String(fd.get("goal") ?? ""),
    });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setStatus("sending");
    const media = new FormData(e.currentTarget).getAll("media").map(String);
    window.setTimeout(() => {
      setStatus("done");
      console.info("SmartAds lead", { ...parsed.data, media });
    }, 900);
  };

  const field =
    "w-full rounded-sm border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none";

  return (
    <section id="plan" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">
              Your campaign starts here
            </p>
            <h2 className="mt-2 text-3xl uppercase sm:text-5xl">
              Get Your Free Media Plan{" "}
              <span className="ember-text">&amp; {rateCardYear} Rate Card</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Planning your next advertising campaign? Tell us your brand, campaign objective and
              target market. Our media planners will prepare a customised media plan with indicative
              budgets, reach estimates and channel recommendations across OTT, digital and
              traditional media.
            </p>
            <p className="mt-3 text-sm font-semibold text-foreground">
              No obligation. No commitment. Just a smarter way to plan your advertising.
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-primary">
              What you'll receive
            </p>
            <ul className="mt-3 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-foreground">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold text-foreground">
              Your customised media plan and rate card will be shared digitally.
            </p>
          </div>

          <div className="glow-panel p-6 sm:p-8" style={{ boxShadow: "var(--shadow-ember)" }}>
            {status === "done" ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
                <h3 className="mt-4 text-3xl uppercase">You're on the list</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Your media plan and the {rateCardYear} rate card are on their way. A SmartAds
                  planner will reach out within one working day.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-4">
                <h3 className="text-2xl uppercase">Claim Your Free Media Plan</h3>
                <p className="-mt-2 text-xs font-bold uppercase tracking-widest text-primary">
                  Your details
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      className={field}
                      placeholder="Ananya Rao"
                      maxLength={100}
                    />
                    {errors.name && <p className="mt-1 text-xs text-primary">{errors.name}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Brand / company
                    </label>
                    <input
                      id="company"
                      name="company"
                      className={field}
                      placeholder="Your brand"
                      maxLength={120}
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-primary">{errors.company}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Work email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={field}
                      placeholder="you@brand.com"
                      maxLength={255}
                    />
                    {errors.email && <p className="mt-1 text-xs text-primary">{errors.email}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={field}
                      placeholder="+91 98xxx xxxxx"
                      maxLength={15}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-primary">{errors.phone}</p>}
                  </div>
                </div>
                <p className="-mt-2 text-xs font-bold uppercase tracking-widest text-primary">
                  Your campaign requirements
                </p>
                <div>
                  <label
                    htmlFor="budget"
                    className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    Monthly media budget
                  </label>
                  <select id="budget" name="budget" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select a range
                    </option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  {errors.budget && <p className="mt-1 text-xs text-primary">{errors.budget}</p>}
                </div>
                <div>
                  <label
                    htmlFor="duration"
                    className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    Campaign duration
                  </label>
                  <select id="duration" name="duration" defaultValue="" className={field}>
                    <option value="" disabled>
                      Select a duration
                    </option>
                    {durations.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {errors.duration && (
                    <p className="mt-1 text-xs text-primary">{errors.duration}</p>
                  )}
                </div>
                <div ref={mediaRef} className="relative">
                  <span
                    id="media-label"
                    className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    Media you're considering (select all that apply)
                  </span>
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={mediaOpen}
                    onClick={() => setMediaOpen((v) => !v)}
                    className={`${field} flex items-center justify-between gap-3 text-left`}
                  >
                    <span className={mediaSel.length ? "text-foreground" : "text-muted-foreground"}>
                      {mediaSel.length === 0
                        ? "Select media…"
                        : mediaSel.length <= 2
                          ? mediaSel.join(", ")
                          : `${mediaSel.length} media selected`}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${mediaOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {mediaOpen && (
                    <div className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-auto rounded-sm border border-input bg-background shadow-lg">
                      {mediaOptions.map((m) => (
                        <label
                          key={m}
                          className="flex cursor-pointer items-center gap-2.5 border-b border-border/60 px-4 py-2.5 text-sm text-foreground last:border-b-0 hover:bg-surface-2"
                        >
                          <input
                            type="checkbox"
                            name="media"
                            value={m}
                            checked={mediaSel.includes(m)}
                            onChange={(e) => toggleMedia(m, e.target.checked)}
                            className="accent-primary"
                          />
                          {m}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cities"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Target cities / regions
                    </label>
                    <input
                      id="cities"
                      name="cities"
                      className={field}
                      placeholder="e.g. Mumbai, Delhi NCR, South India"
                      maxLength={200}
                    />
                    {errors.cities && <p className="mt-1 text-xs text-primary">{errors.cities}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="audience"
                      className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                    >
                      Target audience
                    </label>
                    <input
                      id="audience"
                      name="audience"
                      className={field}
                      placeholder="e.g. Urban 25–40, English + regional"
                      maxLength={200}
                    />
                    {errors.audience && (
                      <p className="mt-1 text-xs text-primary">{errors.audience}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="goal"
                    className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    Campaign objective (optional)
                  </label>
                  <textarea
                    id="goal"
                    name="goal"
                    rows={3}
                    maxLength={500}
                    className={field}
                    placeholder="Launch in Tamil Nadu & Karnataka, target 25–40 urban, CPL under ₹150"
                  />
                  {errors.goal && <p className="mt-1 text-xs text-primary">{errors.goal}</p>}
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-70"
                >
                  {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                  Get My Free Media Plan
                </button>
                <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                  Our team aims to respond within 24 working hours. Rate card figures are indicative
                  benchmarks based on available market information and recent buying references.
                  Final rates, inventory and availability are subject to publisher confirmation.
                </p>
                <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                  Your information is used to respond to your enquiry and is not sold to third
                  parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
