import type { Metadata } from "next";
import { Mail, Github, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SectionEyebrow } from "@/components/MotionPrimitives";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us — Start a Project",
  description:
    "Send your project brief to Jyntra for website development, mobile apps, AI automation, SEO, Google Ads, Meta Ads, social media marketing, or video editing.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Contact & Brief" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Have an idea? <span className="text-[#FFDA00]">Let&apos;s build it.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#CCCCCC]">
            Tell us about your project, budget in INR, and target timeline. Every submission is
            validated and stored persistently in our database.
          </p>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                Direct Email
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-3 inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#FFDA00] break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#FFDA00]" />
                {siteConfig.contactEmail}
              </a>
            </div>

            {siteConfig.socials.github && (
              <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                  Engineering Archive
                </p>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#FFDA00]"
                >
                  <Github className="h-5 w-5 shrink-0 text-[#FFDA00]" />
                  github.com/Yashrajmshr
                </a>
              </div>
            )}

            {siteConfig.whatsappNumber && (
              <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                  WhatsApp
                </p>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#FFDA00]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#FFDA00]" />
                  Chat on WhatsApp
                </a>
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                <ShieldCheck className="h-4 w-4" /> Honest Delivery Guarantee
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#A5A5A5]">
                If SMTP or Resend credentials are not configured in the current environment, you
                will be informed explicitly and given a downloadable summary plus pre-filled email
                draft fallback—never a fake email delivery claim.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#080808] p-6 sm:p-8 lg:p-10">
            <ContactForm defaultService={service || "Website Development"} />
          </div>
        </div>
      </section>
    </>
  );
}
