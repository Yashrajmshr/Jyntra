import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { MetaPixelDiagram, MarketingFunnelDashboard } from "@/components/services/InteractiveServiceWidgets";
import { META_ADS_FEATURES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Meta Ads Management",
  description:
    "Facebook & Instagram Ads, lead generation, e-commerce dynamic ads, retargeting, custom & lookalike audiences, Reels ads, Meta Pixel, Conversions API, A/B testing, and CPL/CPA/ROAS reporting.",
};

export default function MetaAdsPage() {
  return (
    <ServicePageShell
      eyebrow="Paid Media • Social Acquisition"
      title="Meta Ads"
      highlight="Management."
      description="Creative-led Facebook and Instagram advertising reinforced by reliable Meta Pixel + server-side Conversions API tracking, structured A/B creative testing, and honest CPA/CPL/ROAS optimization."
      image="/images/real-social.jpg"
      route="/services/meta-ads"
      serviceNameForForm="Meta Ads Management"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-14">
          <MetaPixelDiagram />
          <MarketingFunnelDashboard title="Meta Ads Sample Attribution Funnel" />

          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Full Meta Advertising Scope
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {META_ADS_FEATURES.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 text-sm font-medium text-[#EEEEEE]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
