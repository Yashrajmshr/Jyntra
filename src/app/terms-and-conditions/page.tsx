import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms governing use of the Jyntra website, portfolio showcases, and project enquiries.",
};

export default function TermsPage() {
  return (
    <section className="bg-[#080808] py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-[#CCCCCC]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#A5A5A5]">Last updated: December 2026</p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">1. Website Content</h2>
        <p className="text-sm leading-relaxed">
          Project case studies marked as Yashraj Mishra team portfolio projects accurately reflect
          team engineering work. Visual campaign items marked as Concept Projects and analytics
          views labelled Sample Demonstration Data are illustrative only.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">2. Marketing &amp; SEO Disclaimers</h2>
        <p className="text-sm leading-relaxed">
          Jyntra does not guarantee specific search engine rankings, AI answer engine inclusion, or
          guaranteed advertising ROAS. All deliverables, milestones, and payment terms are governed
          by individual written project agreements.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">3. Third-Party Marks</h2>
        <p className="text-sm leading-relaxed">
          Technology and platform names listed in the stack marquee (such as React, Next.js,
          Python, Google Ads, Meta, AWS, and Google Cloud) belong to their respective owners and are
          referenced solely to describe tools we work with.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">4. Contact</h2>
        <p className="text-sm leading-relaxed">
          Questions regarding these terms may be sent to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="text-[#FFDA00] underline">
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
