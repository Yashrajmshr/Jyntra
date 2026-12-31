import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { MarketingFunnelDashboard } from "@/components/services/InteractiveServiceWidgets";
import { GOOGLE_ADS_FEATURES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Google Ads Management",
  description:
    "Google Search Ads, Display, YouTube, Shorts, Shopping, Merchant Center, Performance Max, retargeting, conversion tracking, budget optimization, and ROAS-focused reporting.",
};

export default function GoogleAdsPage() {
  return (
    <ServicePageShell
      eyebrow="Paid Media • High Intent"
      title="Google Ads"
      highlight="Management."
      description="Intent-first Search, Display, YouTube, Shopping, and Performance Max campaigns built with rigorous negative keyword hygiene, accurate conversion tracking, and transparent reporting."
      image="/images/srv-gads.webp"
      route="/services/google-ads"
      serviceNameForForm="Google Ads Management"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-14">
          <MarketingFunnelDashboard title="Google Ads Sample Funnel Dashboard" />

          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              What&apos;s Included in Google Ads Management
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GOOGLE_ADS_FEATURES.map((feat) => (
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
