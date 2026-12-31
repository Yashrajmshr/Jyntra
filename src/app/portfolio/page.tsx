import type { Metadata } from "next";
import { PortfolioFilterGrid } from "@/components/home/HomeInteractive";
import { SectionEyebrow } from "@/components/MotionPrimitives";
import { CREATIVE_CONCEPTS, TEAM_LIVE_WEBSITES } from "@/data/seed";
import { readDb } from "@/lib/store";
import { ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore real software engineering, web development, AI, machine learning, and automation projects from Yashraj Mishra's team portfolio—plus labelled concept showcases.",
};

export default async function PortfolioPage() {
  const db = await readDb();
  const projects = db.projects.filter((p) => p.published).sort((a, b) => a.order - b.order);

  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Portfolio Archive" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Built systems. <span className="text-[#FFDA00]">Honest credit.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#CCCCCC]">
            Every project below is a real build from{" "}
            <strong className="text-white">Yashraj Mishra&apos;s team portfolio</strong>—not a
            fabricated client claim. Open any case study to inspect architecture, workflows, and
            source repositories.
          </p>
          <a
            href="https://portfolio-kveu.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
          >
            View Yashraj Mishra&apos;s Portfolio <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <PortfolioFilterGrid projects={projects} />
        </div>
      </section>

      {/* Team Live Website Portfolios (Sudhanshu Verma & Chandrakant Verma) */}
      <section className="border-t border-white/10 bg-[#080808] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <SectionEyebrow label="Live Team Portfolios" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Yashraj, Sudhanshu &amp; <span className="text-[#FFDA00]">Chandrakant.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
              Verified software, AI, and live website builds showcased directly from each team
              member&apos;s portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Yashraj Mishra */}
            <div className="rounded-3xl border border-[#FFDA00]/40 bg-[#121212] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Yashraj Mishra</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFDA00]">
                    {projects.length} Featured Builds • Full-Stack &amp; AI/ML
                  </p>
                </div>
                <a
                  href="https://portfolio-kveu.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFDA00] px-4 py-2 text-xs font-extrabold text-[#080808]"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5">
                {projects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.repoUrl || `/portfolio/${proj.slug}`}
                    target={proj.repoUrl ? "_blank" : undefined}
                    rel={proj.repoUrl ? "noopener noreferrer" : undefined}
                    className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#080808] p-3.5 hover:border-[#FFDA00]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white group-hover:text-[#FFDA00] truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] text-[#A5A5A5] truncate">{proj.tagline}</p>
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase text-[#FFDA00]/80">
                        {proj.category} • {proj.status}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777] group-hover:text-[#FFDA00]" />
                  </a>
                ))}
              </div>
            </div>
            {/* Sudhanshu Verma */}
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Sudhanshu Verma</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFDA00]">
                    50+ Websites • Digital Marketing &amp; SEO
                  </p>
                </div>
                <a
                  href="https://sudhanshu-portfolio1.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFDA00] px-4 py-2 text-xs font-extrabold text-[#080808]"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TEAM_LIVE_WEBSITES.sudhanshu.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#080808] p-3.5 hover:border-[#FFDA00]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white group-hover:text-[#FFDA00] truncate">
                        {site.name}
                      </p>
                      <p className="text-[11px] text-[#A5A5A5] truncate">{site.desc}</p>
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase text-[#FFDA00]/80">
                        {site.category}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777] group-hover:text-[#FFDA00]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Chandrakant Verma */}
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Chandrakant Verma</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFDA00]">
                    70+ Websites • Website Development
                  </p>
                </div>
                <a
                  href="https://portfolio-chandrakant-verma.onrender.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFDA00] px-4 py-2 text-xs font-extrabold text-[#080808]"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TEAM_LIVE_WEBSITES.chandrakant.map((site) => (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#080808] p-3.5 hover:border-[#FFDA00]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-white group-hover:text-[#FFDA00] truncate">
                        {site.name}
                      </p>
                      <p className="text-[11px] text-[#A5A5A5] truncate">{site.desc}</p>
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase text-[#FFDA00]/80">
                        {site.category}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777] group-hover:text-[#FFDA00]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Showcase Section */}
      <section className="bg-[#F5F5F5] text-[#080808] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Demonstration Gallery" tone="light" />
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
            Concept <span className="bg-[#FFDA00] px-2">Creative Projects.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#444]">
            These visual campaigns use AI-generated editorial photography to illustrate creative direction and are explicitly labelled as
            demonstration Concept Projects.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CREATIVE_CONCEPTS.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#080808]">
                  <img src={item.image} alt={`Photorealistic concept artwork for ${item.title}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className="absolute top-3 right-3 rounded-full bg-[#FFDA00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#080808]">
                    Concept
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#666]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#080808]">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
