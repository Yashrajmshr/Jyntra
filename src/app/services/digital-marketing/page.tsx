import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { MarketingFunnelDashboard } from "@/components/services/InteractiveServiceWidgets";
import { DIGITAL_MARKETING_SERVICES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Digital Marketing",
  description:
    "SEO, AI SEO (AEO & GEO), Social Media Marketing, PPC, Google Ads, Meta Ads, content, YouTube, email, WhatsApp, influencer, affiliate, AI marketing, automation, lead generation, CRO, and ORM.",
};

export default function DigitalMarketingPage() {
  return (
    <ServicePageShell
      eyebrow="Growth • Performance"
      title="Digital"
      highlight="Marketing."
      description="Integrated acquisition and retention systems built around real analytics, conversion-focused landing pages, and creative experimentation—never vanity metrics or empty guarantees."
      image="/images/real-dm.jpg"
      route="/services/digital-marketing"
      serviceNameForForm="Digital Marketing"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16">
          <MarketingFunnelDashboard title="Full-Funnel Growth Visualization" />

          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Complete Digital Marketing Capabilities
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DIGITAL_MARKETING_SERVICES.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#121212] p-6 hover:border-[#FFDA00]/60 transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#FFDA00]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#A5A5A5]">
                    {item.desc}
                  </p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FFDA00] hover:text-white"
                    >
                      Dedicated Page <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
