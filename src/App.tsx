import { Hero } from "@/components/site/Hero";
import { ChannelRail, PlatformRail } from "@/components/site/Rails";
import { WhyOtt } from "@/components/site/WhyOtt";
import { CaseStudies } from "@/components/site/CaseStudies";
import { WhySmartAds } from "@/components/site/WhySmartAds";
import { LeadForm } from "@/components/site/LeadForm";

export function App() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <PlatformRail />
        <ChannelRail />
        <WhyOtt />
        <CaseStudies />
        <WhySmartAds />
        <LeadForm />
      </main>
    </div>
  );
}
