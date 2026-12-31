import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Jyntra collects, uses, and protects project enquiry data.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#080808] py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6 text-[#CCCCCC]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">Legal</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">Privacy Policy</h1>
        <p className="text-xs text-[#A5A5A5]">Last updated: December 2026</p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">1. Information We Collect</h2>
        <p className="text-sm leading-relaxed">
          When you submit a project enquiry through Jyntra, we collect the information you provide:
          name, email address, mobile number, company name, optional website URL, required service,
          budget range, timeline, project description, and optional attachment filename metadata.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">2. How We Use Information</h2>
        <p className="text-sm leading-relaxed">
          Enquiry details are used solely to review your request, prepare project proposals, and
          respond to your communication. We do not sell, rent, or trade personal enquiry data.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">3. Storage &amp; Security</h2>
        <p className="text-sm leading-relaxed">
          Submissions are protected behind an authenticated admin dashboard using HTTP-only signed
          session cookies and environment-configured credentials. Production deployments should use
          managed PostgreSQL/Supabase with TLS encryption and regular backups.
        </p>

        <h2 className="font-display text-2xl font-bold text-white pt-4">4. Contact &amp; Deletion Requests</h2>
        <p className="text-sm leading-relaxed">
          To request access to or deletion of your submitted enquiry data, email{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="text-[#FFDA00] underline">
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
