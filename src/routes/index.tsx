import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ChannelRail, PlatformRail } from "@/components/site/Rails";
import { WhyOtt } from "@/components/site/WhyOtt";
import { CaseStudies } from "@/components/site/CaseStudies";
import { WhySmartAds } from "@/components/site/WhySmartAds";
import { LeadForm } from "@/components/site/LeadForm";
import { Footer } from "@/components/site/Footer";

const title = "SmartAds | Media Buying & Advertising Platform in India";
const description =
  "SmartAds is a media buying and advertising platform connecting brands with online and offline advertising across India — OTT, CTV, digital, TV, radio, print, cinema and outdoor. Get a free media plan and the 2026 rate card.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AdvertisingAgency",
          name: "SmartAds",
          description,
          areaServed: "IN",
          url: "https://smartads.in",
          email: "support@smartads.in",
          telephone: "+91 900 400 1000",
          address: {
            "@type": "PostalAddress",
            streetAddress: "B-21, Star Trade Center, Chamunda Circle, Borivali West",
            addressLocality: "Mumbai",
            postalCode: "400092",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <PlatformRail />
        <ChannelRail />
        <WhyOtt />
        <CaseStudies />
        <WhySmartAds />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
