import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Sparkles,
  Code2,
  Cpu,
  TrendingUp,
  Film,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { CinematicHero } from "@/components/home/CinematicHero";
import { CinemaReelTheater } from "@/components/home/MotionReelCanvas";
import { WebkulEcosystemSection, AiWorkflowLab } from "@/components/home/WebkulEcosystemSection";
import { KineticScrollBand } from "@/components/home/KineticScrollBand";
import {
  PortfolioFilterGrid,
  InteractiveProcessTimeline,
  FaqAccordion,
} from "@/components/home/HomeInteractive";
import { ContactForm } from "@/components/ContactForm";
import { TeamCard } from "@/components/TeamCard";
import { Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import { CREATIVE_CONCEPTS, TECHNOLOGY_MARQUEE } from "@/data/seed";
import { readDb } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { serviceLinks } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const db = await readDb();
  const projects = db.projects.filter((p) => p.published).sort((a, b) => a.order - b.order);
  const blogs = db.blogs
    .filter((b) => b.published)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3);
  const team = db.team.filter((t) => t.published).sort((a, b) => a.order - b.order);

  return (
    <>
      {/* SECTION 1 — CINEMATIC HERO */}
      <CinematicHero />

      {/* SECTION 2 — TECHNOLOGY MARQUEE */}
      <section
        aria-label="Technologies and Platforms"
        className="border-y border-white/10 bg-[#111111] py-7 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA00]">
            Technologies &amp; Platforms We Build With
          </p>
          <p className="text-[11px] text-[#A5A5A5]">
            Displayed as engineering &amp; marketing stack — not client logos or official partnerships.
          </p>
        </div>

        <div className="relative overflow-hidden space-y-3">
          <div className="animate-marquee flex items-center gap-4">
            {[...TECHNOLOGY_MARQUEE, ...TECHNOLOGY_MARQUEE].map((tech, idx) => (
              <div
                key={`row1-${tech.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#080808] px-5 py-2.5 hover:border-[#FFDA00]/50 transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-[#FFDA00]" />
                <span className="font-display text-sm font-bold text-white whitespace-nowrap">
                  {tech.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#888]">
                  {tech.group}
                </span>
              </div>
            ))}
          </div>
          <div className="animate-marquee-reverse flex items-center gap-4">
            {[...TECHNOLOGY_MARQUEE].reverse().concat([...TECHNOLOGY_MARQUEE].reverse()).map((tech, idx) => (
              <div
                key={`row2-${tech.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#0C0C0C] px-5 py-2.5 hover:border-[#FFDA00]/50 transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-white/40" />
                <span className="font-display text-sm font-bold text-white/90 whitespace-nowrap">
                  {tech.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#777]">
                  {tech.group}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WEBKUL-INSPIRED INTERACTIVE SOLUTIONS ECOSYSTEM */}
      <WebkulEcosystemSection />

      {/* GSAP SCROLL-LINKED KINETIC VELOCITY BAND */}
      <KineticScrollBand />

      {/* INTERACTIVE STOCK FOOTAGE THEATER */}
      <CinemaReelTheater />

      {/* SECTION 3 — ABOUT JYNTRA (LIGHT CONTRAST BAND) */}
      <section className="bg-[#F5F5F5] text-[#080808] py-20 lg:py-28 editorial-grid-light">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6">
              <SectionEyebrow label="About Jyntra" tone="light" />
              <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.98] tracking-tight">
                Technology meets <span className="bg-[#FFDA00] px-2">creativity.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#333333]">
                Most businesses are forced to split their vision across disconnected freelancers—one
                for the website, another for AI or automation, and a separate team for ads and video.
                Jyntra unites software engineering, artificial intelligence, creative direction, and
                performance marketing inside one sharp workflow.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#555555]">
                Every build starts with honest scoping, clean architecture, measurable tracking, and
                distinctive visual storytelling designed to earn attention and move people to act.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { icon: Code2, label: "Full-Stack Web & Mobile Apps" },
                  { icon: Cpu, label: "AI, ML & Process Automation" },
                  { icon: TrendingUp, label: "SEO, AEO, GEO & Paid Media" },
                  { icon: Film, label: "Reels, Motion & Brand Systems" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3.5"
                  >
                    <item.icon className="h-5 w-5 shrink-0 text-[#080808]" />
                    <span className="text-sm font-bold">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#FFDA00] hover:text-[#080808] transition-colors"
                >
                  More About Us <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 rounded-full border border-black/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#080808] hover:border-black transition-colors"
                >
                  Meet the Team
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-black/15 bg-[#080808] p-7 sm:p-10 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-5">
                  <span className="font-mono text-xs font-bold text-[#FFDA00]">
                    JYNTRA / SYSTEM MODEL
                  </span>
                  <span className="rounded-full bg-[#FFDA00] px-3 py-1 text-[10px] font-extrabold uppercase text-[#080808]">
                    End-to-End
                  </span>
                </div>
                <figure className="mt-5 overflow-hidden rounded-xl border border-white/10">
                  <img src="/images/about-studio.webp" alt="Illustrative worktable with design sketches, camera and laptop" loading="lazy" decoding="async" className="aspect-[16/7] w-full object-cover" />
                  <figcaption className="px-3 py-2 text-[10px] text-[#A5A5A5]">Illustrative studio scene</figcaption>
                </figure>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      step: "01",
                      title: "Engineer",
                      desc: "Next.js, React, Flutter, FastAPI, PostgreSQL, ERP & CRM foundations built for speed.",
                    },
                    {
                      step: "02",
                      title: "Automate",
                      desc: "Applied NLP, XGBoost models, smart chatbots, and business workflow automation.",
                    },
                    {
                      step: "03",
                      title: "Design",
                      desc: "Bold visual systems, motion graphics, product creatives, and high-retention reels.",
                    },
                    {
                      step: "04",
                      title: "Scale",
                      desc: "Technical SEO, AEO/GEO, Google & Meta Ads with honest server-side tracking.",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.step}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#141414] p-4 hover:border-[#FFDA00]/60 transition-colors"
                    >
                      <span className="font-mono text-sm font-black text-[#FFDA00]">
                        {pillar.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold">{pillar.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">{pillar.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTERACTIVE AI & AUTOMATION PIPELINE LAB */}
      <AiWorkflowLab />

      {/* SECTION 4 — OUR SERVICES (ASYMMETRIC DARK SHOWCASE) */}
      <section className="bg-[#080808] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionEyebrow label="Our Services" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.98] tracking-tight">
                Digital craft built for{" "}
                <span className="text-[#FFDA00]">real momentum.</span>
              </h2>
            </Reveal>
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
            >
              View All Services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {serviceLinks.map((service, idx) => {
              const spanWide = idx === 0 || idx === 7;
              return (
                <Reveal
                  key={service.slug}
                  delay={Math.min(idx * 0.04, 0.28)}
                  className={spanWide ? "md:col-span-2" : ""}
                >
                  <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/65 transition-all">
                    <Link
                      href={service.href}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-[#080808]"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#080808]/85 border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFDA00]">
                        {service.category}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                        <Link href={service.href}>{service.title}</Link>
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#A5A5A5]">
                        {service.description}
                      </p>
                      <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10">
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] hover:text-white transition-colors"
                        >
                          Explore <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — PORTFOLIO (REAL TEAM PROJECTS) */}
      <section className="border-t border-white/10 bg-[#0D0D0D] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionEyebrow label="Portfolio Archive" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Real engineering, <span className="text-[#FFDA00]">openly credited.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
                These are actual software, AI, machine learning, and automation builds from{" "}
                <strong className="text-white">Yashraj Mishra&apos;s team portfolio</strong>—not
                misrepresented paid client engagements.
              </p>
            </Reveal>
          </div>

          <PortfolioFilterGrid projects={projects} showAllLink />
        </div>
      </section>

      {/* SECTION 6 — CREATIVE SHOWCASE (CONCEPT PROJECTS) */}
      <section className="bg-[#FFFFFF] text-[#080808] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionEyebrow label="Creative Showcase" tone="light" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Visual campaign <span className="bg-[#FFDA00] px-2">concepts.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#444444]">
                A curated demonstration gallery illustrating Jyntra&apos;s creative direction across
                fashion, hardware, dining, real estate, social media, reels, and e-commerce. All
                items below feature AI-generated editorial imagery and are clearly labelled as <strong>Concept Projects</strong>.
              </p>
            </Reveal>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-[#F5F5F5] px-4 py-2 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-4 w-4" /> Demonstration Work Only
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CREATIVE_CONCEPTS.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.04, 0.25)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#F5F5F5] hover:border-black transition-colors">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#080808]">
                    <img
                      src={item.image}
                      alt={`Photorealistic concept artwork for ${item.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-[#FFDA00] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#080808]">
                      Concept Project
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#555555]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#080808]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#444444]">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                      {item.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded bg-white border border-black/10 px-2 py-0.5 text-[10px] font-semibold text-[#222222]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — OUR PROCESS (9 INTERACTIVE STEPS) */}
      <section className="bg-[#080808] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12">
            <SectionEyebrow label="Our Process" />
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              From raw idea to <span className="text-[#FFDA00]">ongoing growth.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
              Select any stage below to inspect deliverables and how Jyntra keeps engineering and
              marketing aligned from discovery through maintenance.
            </p>
          </Reveal>

          <InteractiveProcessTimeline />
        </div>
      </section>

      {/* SECTION 8 — OUR TEAM */}
      <section className="border-t border-white/10 bg-[#111111] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionEyebrow label="Our Team" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                The minds behind <span className="text-[#FFDA00]">Jyntra.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
                Only verified profile information is published. Unavailable team member bios,
                titles, and links remain unpublished until confirmed.
              </p>
            </Reveal>
            <Link
              href="/team"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
            >
              View Full Team Page <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — BLOGS */}
      <section className="bg-[#F5F5F5] text-[#080808] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionEyebrow label="Insights & Journal" tone="light" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Latest from our <span className="bg-[#FFDA00] px-2">thinking.</span>
              </h2>
            </Reveal>
            <Link
              href="/blogs"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#FFDA00] hover:text-[#080808] transition-colors"
            >
              Read All Articles <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogs.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white hover:border-black transition-colors"
              >
                <Link
                  href={`/blogs/${post.slug}`}
                  className="block aspect-[16/9] w-full overflow-hidden bg-[#080808]"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                    <span className="rounded bg-[#FFDA00] px-2 py-0.5 text-[#080808]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#555555]">
                      <Clock className="h-3.5 w-3.5" /> {post.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#080808] group-hover:underline">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555555] line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-black/10 text-xs text-[#666666]">
                    <span>{formatDate(post.publishedAt)}</span>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1 font-extrabold text-[#080808]"
                    >
                      Read <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FAQ */}
      <section className="bg-[#080808] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <SectionEyebrow label="FAQ" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold leading-tight">
                Clear answers, <span className="text-[#FFDA00]">no guesswork.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#A5A5A5]">
                Pricing models, realistic timelines, technologies, maintenance, and our honest
                approach to marketing claims.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
              >
                Ask a Specific Question <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — CONVERSION CONTACT SECTION */}
      <section className="border-t border-white/10 bg-[#111111] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionEyebrow label="Start a Project" />
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.98] tracking-tight">
                Have an idea?
                <br />
                Let&apos;s build something{" "}
                <span className="text-[#FFDA00]">extraordinary.</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#B5B5B5]">
                Share your goals, budget range in INR, and timeline. Your enquiry is stored safely in
                our backend database, with downloadable summary and email-draft fallback built in.
              </p>

              <ul className="mt-8 space-y-3 text-sm text-[#DDDDDD]">
                {[
                  "Frontend & backend validation with spam protection",
                  "Downloadable project enquiry summary",
                  "Transparent response — zero fake submission claims",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-white/10 bg-[#080808] p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                  <Layers className="h-4 w-4" /> Typical Response Focus
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A5A5]">
                  Scope clarity, honest architecture recommendations, realistic timeline estimates,
                  and practical next steps tailored to your goals.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#080808] p-6 sm:p-8 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
