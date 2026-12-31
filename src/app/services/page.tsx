import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceLinks } from "@/lib/config";
import { SectionEyebrow } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Jyntra's capabilities across website development, app development, AI automation, digital marketing, SEO (AEO & GEO), social media, Google Ads, Meta Ads, and video editing.",
};

export default function ServicesHubPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Full Capabilities" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Engineering, AI &amp; <span className="text-[#FFDA00]">growth under one roof.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#CCCCCC]">
            Every service is built to connect seamlessly with the next—fast code powers better SEO,
            clean tracking powers smarter ads, and sharp creative multiplies conversion.
          </p>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {serviceLinks.map((service, idx) => (
            <article
              key={service.slug}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/65 transition-colors flex flex-col"
            >
              <Link href={service.href} className="block aspect-[16/9] overflow-hidden bg-[#080808]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#FFDA00]">0{idx + 1}</span>
                  <span className="rounded-full border border-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#CCCCCC]">
                    {service.category}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                  <Link href={service.href}>{service.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">{service.description}</p>
                <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/10">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] hover:text-white"
                  >
                    Open Service Page <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-bold text-white/80 hover:text-[#FFDA00]"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Expanded Enterprise & Creative Suite (Webkul + DigiStreet Full Coverage) */}
      <section className="border-t border-white/10 bg-[#F5F5F5] text-[#080808] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Extended Enterprise & Creative Suite" tone="light" />
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Every capability from <span className="bg-[#FFDA00] px-2">storefront to AI.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#444]">
            Complete coverage across enterprise commerce, marketplace engineering, ERP/CRM,
            headless architecture, PIM, generative AI, branding, PR, and video production.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "eCommerce & Multi-Vendor Marketplaces",
                items: ["B2B, B2C, C2C & D2C Marketplaces", "Shopify, WooCommerce & Custom Stores", "POS (Point of Sale) Integration", "Hyperlocal, Rental & Booking Platforms", "Store Redesign, Migration & Support"],
              },
              {
                title: "Headless Commerce & PWA",
                items: ["Headless Next.js & React Storefronts", "Headless Marketplaces", "Progressive Web Apps (PWA)", "Core Web Vitals & Speed Optimization", "API-First Decoupled Architecture"],
              },
              {
                title: "ERP, CRM & PIM Systems",
                items: ["Custom ERP, HRMS & LMS Solutions", "Healthcare ERP & Clinic Workflows", "Supply Chain & Inventory Tracking", "Custom CRM & Lead Pipelines", "PIM, DAM & Master Data Management"],
              },
              {
                title: "AI, LLM & Automation",
                items: ["Generative AI & LLM Integration", "Conversational AI Chatbots & Semantic Search", "AI-OCR Document Digitization", "Text-to-SQL & Predictive ML APIs", "Business Process & Workflow Automation"],
              },
              {
                title: "Branding, Creative & PR",
                items: ["Brand Strategy & Visual Identity", "Logo, Packaging & Design Collateral", "Copywriting & Communication Systems", "Online Reputation Management (ORM)", "Digital PR & Media Outreach"],
              },
              {
                title: "Video, Creators & Lead Systems",
                items: ["Brand & Ad Film Production", "AI-Assisted Video Generation", "Instagram Reels & YouTube Shorts", "Influencer 2.0 & UGC Campaigns", "B2B Lead Generation Funnels"],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="flex flex-col rounded-2xl border border-black/10 bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#080808]">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-[#444]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#080808]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(group.title)}`}
                  className="mt-auto pt-5 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:underline"
                >
                  Scope This Service <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
