import Link from "next/link";
import { ArrowUpRight, Mail, Github, Linkedin, Instagram, Youtube, Shield } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { serviceLinks, siteConfig, verifiedSocialEntries } from "@/lib/config";

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
  YouTube: Youtube,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080808] text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Jyntra Home">
              <BrandLogo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
              We build brands that move. Jyntra unites full-stack engineering, artificial intelligence,
              creative production, and performance marketing into one focused agency partner.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex w-fit items-center gap-2 text-white hover:text-[#FFDA00] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#FFDA00]" />
                {siteConfig.contactEmail}
              </a>
            </div>
            {verifiedSocialEntries.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {verifiedSocialEntries.map(({ label, href }) => {
                  const Icon = socialIconMap[label];
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#FFDA00] hover:bg-[#FFDA00] hover:text-[#080808] transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A5A5A5]">
              {serviceLinks.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
              Company
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A5A5A5]">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/team" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="/blogs" className="hover:text-white transition-colors">Blogs</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 hover:text-[#FFDA00] transition-colors"
                >
                  <Shield className="h-3.5 w-3.5" /> Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Column */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-[#121212] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
                Ready to move?
              </p>
              <p className="mt-2 font-display text-xl font-bold text-white leading-snug">
                Have an idea? Let&apos;s build something extraordinary.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFDA00] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
              >
                Start a Project <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark Banner */}
        <div className="mt-14 overflow-hidden border-t border-b border-white/10 py-6">
          <p className="font-display text-[13vw] lg:text-[9.5rem] font-extrabold leading-[0.85] tracking-tighter text-stroke-white select-none text-center">
            JYNTRA<span className="text-[#FFDA00]" style={{ WebkitTextStroke: "0px" }}>.</span>
          </p>
        </div>

        {/* Legal Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#A5A5A5] sm:flex-row sm:items-center">
          <p>
            © {year} Jyntra. All rights reserved. Built with Next.js, TypeScript &amp; intentional craft.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
