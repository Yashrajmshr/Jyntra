import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { SEO_PILLARS } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "SEO, AI SEO, AEO & GEO Services",
  description:
    "Comprehensive On-Page, Off-Page, Technical, Local, E-Commerce, International, Content, Advanced SEO, AI SEO/AEO/GEO, and honest Search Console/GA4 reporting. No guaranteed rankings.",
};

export default function SeoServicePage() {
  return (
    <ServicePageShell
      eyebrow="Growth • Organic & AI Search"
      title="Search Engine"
      highlight="Optimization."
      description="Ten disciplined pillars spanning classic Technical & Content SEO plus modern AI SEO, AEO, and GEO—preparing your site for Google Search, AI Overviews, ChatGPT Search, and Perplexity."
      image="/images/srv-seo.webp"
      route="/services/seo"
      serviceNameForForm="Search Engine Optimization (SEO / AEO / GEO)"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex items-start gap-3 rounded-2xl border border-[#FFDA00]/40 bg-[#FFDA00]/10 p-5 text-sm text-[#EEEEEE]">
            <Info className="h-5 w-5 shrink-0 text-[#FFDA00] mt-0.5" />
            <p>
              <strong>Honest Search Policy:</strong> Jyntra does not guarantee specific search
              engine rankings, #1 placements, or AI citation inclusion. We commit to rigorous
              technical execution, semantic clarity, clean structured data, and transparent monthly
              reporting via Search Console and GA4.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SEO_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7 hover:border-[#FFDA00]/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-black text-[#FFDA00]">{pillar.num}</span>
                  <h2 className="font-display text-2xl font-bold text-white">{pillar.title}</h2>
                </div>
                <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {pillar.items.map((item) => (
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
