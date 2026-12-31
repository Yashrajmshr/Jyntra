import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Code2, Cpu, TrendingUp, Film } from "lucide-react";
import { SectionEyebrow } from "@/components/MotionPrimitives";
import { InteractiveProcessTimeline } from "@/components/home/HomeInteractive";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Jyntra unites software engineering, AI automation, digital marketing, and creative production with transparent scoping and zero fabricated claims.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
          <SectionEyebrow label="About Jyntra" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Built at the intersection of <span className="text-[#FFDA00]">code &amp; culture.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#CCCCCC]">
            Jyntra exists to eliminate the gap between builders and marketers. Modern brands cannot
            afford disconnected vendors—your frontend performance impacts your SEO, your event
            tracking defines your paid media efficiency, and your creative direction decides whether
            people pause or scroll past.
          </p>
          </div>
          <figure className="overflow-hidden rounded-3xl border border-white/15 bg-[#121212]">
            <img src="/images/about-studio.webp" alt="Illustrative technology and creative worktable with design sketches, camera and laptop" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="px-4 py-3 text-xs text-[#A5A5A5]">Illustrative studio scene</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#F5F5F5] text-[#080808] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Code2, title: "Engineering First", desc: "Clean Next.js, React, Node.js, FastAPI, Flutter, ERP, and CRM builds with maintainable code." },
            { icon: Cpu, title: "Practical AI", desc: "Applied NLP, machine learning, chatbots, and automation designed around real workflow friction." },
            { icon: TrendingUp, title: "Ethical Growth", desc: "Technical SEO, AEO/GEO, Google Ads, and Meta Ads with zero fake ranking guarantees." },
            { icon: Film, title: "Sharp Creative", desc: "Editorial art direction, short-form Reels, motion graphics, and product visuals." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-black/10 bg-white p-6">
              <item.icon className="h-7 w-7 text-[#080808]" />
              <h2 className="mt-4 font-display text-2xl font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#555]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#080808] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow label="Our Principles" />
              <h2 className="mt-4 font-display text-4xl font-bold text-white">
                How we earn trust without hype.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {[
                "No fabricated client logos, fake awards, invented testimonials, or inflated revenue claims.",
                "Team portfolio builds are clearly credited as Yashraj Mishra's team portfolio projects.",
                "Concept campaigns and sample analytics dashboards are always explicitly labelled.",
                "Unavailable team details remain unpublished until verified.",
                "Every website enquiry persists genuinely—never showing a fake success state.",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#121212] p-5 text-sm sm:text-base text-[#DDDDDD]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FFDA00] mt-0.5" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow label="Execution Blueprint" />
              <h2 className="mt-3 font-display text-4xl font-bold text-white">Our 9-Step Process</h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808]"
            >
              Start Discovery <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <InteractiveProcessTimeline />
        </div>
      </section>
    </>
  );
}
