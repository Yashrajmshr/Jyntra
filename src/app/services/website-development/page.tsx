import type { Metadata } from "next";
import { CheckCircle2, Layers } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { LaptopMobileMockup } from "@/components/services/InteractiveServiceWidgets";
import { WEB_DEV_SERVICES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Website Development & Automation",
  description:
    "Custom website development, responsive corporate sites, e-commerce, Shopify, WordPress, full-stack platforms, APIs, chatbots, AI automation, ERP, healthcare ERP, CRM, and cloud deployment.",
};

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePageShell
      eyebrow="Engineering • Full-Stack"
      title="Website"
      highlight="Development."
      description="From high-converting brand websites and Shopify storefronts to full-stack platforms, ERP/CRM systems, and AI business automation—engineered for speed, accessibility, and clean scale."
      image="/images/real-dev.jpg"
      route="/services/website-development"
      serviceNameForForm="Website Development"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16">
          <LaptopMobileMockup />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WEB_DEV_SERVICES.map((bucket) => (
              <div
                key={bucket.group}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                  <Layers className="h-4 w-4" />
                  {bucket.group}
                </div>
                <ul className="mt-5 space-y-2.5">
                  {bucket.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#DDDDDD]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#121212] p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              System Architecture Layers We Standardize
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                { layer: "01. Presentation", items: "Next.js • React • TypeScript • Tailwind • Accessibility" },
                { layer: "02. API & Logic", items: "Node.js • Express • FastAPI • REST / Webhooks • Auth" },
                { layer: "03. Data & AI", items: "PostgreSQL • Prisma • MongoDB • Firestore • NLP / Automation" },
                { layer: "04. Cloud & Speed", items: "Vercel • Render • AWS • GCP • Core Web Vitals" },
              ].map((block) => (
                <div key={block.layer} className="rounded-2xl border border-white/10 bg-[#080808] p-5">
                  <p className="font-mono text-xs font-bold text-[#FFDA00]">{block.layer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CCCCCC]">{block.items}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
