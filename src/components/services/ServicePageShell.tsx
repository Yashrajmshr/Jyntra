import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SectionEyebrow } from "@/components/MotionPrimitives";

interface ServicePageShellProps {
  title: string;
  highlight: string;
  eyebrow: string;
  description: string;
  image: string;
  route: string;
  serviceNameForForm: string;
  children: React.ReactNode;
}

export function ServicePageShell({
  title,
  highlight,
  eyebrow,
  description,
  image,
  route,
  serviceNameForForm,
  children,
}: ServicePageShellProps) {
  // Only use the relevant illustrative clip, never pretend stock footage is a client deliverable.
  const serviceVideo: Record<string, string> = {
    "/services/website-development": "/videos/web.mp4",
    "/services/digital-marketing": "/videos/growth.mp4",
    "/services/seo": "/videos/ai.mp4",
    "/services/video-editing": "/videos/cinema.mp4",
  };
  const video = serviceVideo[route];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${title} ${highlight}`.trim(),
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    description,
    url: `${siteConfig.url}${route}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      { "@type": "ListItem", position: 3, name: `${title} ${highlight}`.trim(), item: `${siteConfig.url}${route}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Band */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080808] py-16 lg:py-24 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#A5A5A5]">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#FFDA00] font-semibold">{`${title} ${highlight}`.trim()}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionEyebrow label={eyebrow} />
              <h1 className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-white">
                {title} <span className="text-[#FFDA00]">{highlight}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#CCCCCC]">
                {description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(serviceNameForForm)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
                >
                  Request a Proposal <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
                >
                  View Related Builds
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#121212]">
                {video ? (
                  <>
                    <video
                      src={video}
                      poster={image}
                      controls
                      muted
                      playsInline
                      preload="none"
                      aria-label={`Illustrative stock footage for ${title} ${highlight}`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <p className="px-4 py-3 text-xs text-[#A5A5A5]">Illustrative stock preview</p>
                  </>
                ) : (
                  <img src={image} alt={`${title} ${highlight}`} className="aspect-[16/10] w-full object-cover" />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {children}

      {/* Bottom Conversion Strip */}
      <section className="border-t border-white/10 bg-[#FFDA00] text-[#080808] py-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em]">Ready to start?</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Scope your {serviceNameForForm.toLowerCase()} build with Jyntra.
            </h2>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(serviceNameForForm)}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#080808] px-7 py-4 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-white hover:text-[#080808] transition-colors"
          >
            Start a Project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
