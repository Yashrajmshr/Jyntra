import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { SocialFeedMockup } from "@/components/services/InteractiveServiceWidgets";
import { SMM_CATEGORIES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Social Media Marketing",
  description:
    "Social media management, content creation, Reels & Shorts marketing, paid social advertising, platform marketing, branding, influencer/UGC, and analytics reporting.",
};

export default function SocialMediaMarketingPage() {
  return (
    <ServicePageShell
      eyebrow="Growth • Social & Brand"
      title="Social Media"
      highlight="Marketing."
      description="Cohesive content calendars, carousel design, short-form Reels & Shorts, paid social testing, creator collaborations, and transparent monthly reporting across every major platform."
      image="/images/real-social.jpg"
      route="/services/social-media-marketing"
      serviceNameForForm="Social Media Marketing"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
              Interactive Feed Concepts
            </p>
            <h2 className="mt-2 mb-8 font-display text-3xl sm:text-4xl font-bold text-white">
              Visual Content Systems Built for Feeds
            </h2>
            <SocialFeedMockup />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SMM_CATEGORIES.map((cat) => (
              <div
                key={cat.code}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFDA00] font-display text-sm font-black text-[#080808]">
                    {cat.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">{cat.title}</h3>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#CCCCCC]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
