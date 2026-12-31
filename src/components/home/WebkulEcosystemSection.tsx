"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Cpu,
  Smartphone,
  ShoppingBag,
  TrendingUp,
  Film,
  CheckCircle2,
  Zap,
  GitBranch,
  Database,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReelVariant } from "@/components/home/MotionReelCanvas";
import { RealVideo } from "@/components/home/RealVideo";

interface EcosystemTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  headline: string;
  description: string;
  highlights: string[];
  stack: string[];
  href: string;
  cta: string;
  variant: ReelVariant;
  metricsPreview: { label: string; value: string }[];
}

const ECOSYSTEM_TABS: EcosystemTab[] = [
  {
    id: "web",
    label: "Web & Full-Stack",
    icon: Globe,
    eyebrow: "Webkul-Style Modular Architecture",
    headline: "Scalable websites, portals & enterprise apps.",
    description:
      "From lightning-fast corporate sites to complex multi-role platforms, ERPs, CRMs, and headless commerce engineered cleanly on modern frameworks.",
    highlights: [
      "Custom Next.js, React & Node.js platforms",
      "ERP, Healthcare ERP & CRM workflows",
      "REST APIs, webhooks & cloud deployments",
      "Technical SEO & Core Web Vitals built-in",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    href: "/services/website-development",
    cta: "Explore Web Development",
    variant: "tunnel",
    metricsPreview: [
      { label: "Architecture", value: "App Router SSR" },
      { label: "Styling", value: "Tailwind v4" },
      { label: "Deployment", value: "Vercel / AWS" },
    ],
  },
  {
    id: "ai",
    label: "AI & Automation",
    icon: Cpu,
    eyebrow: "Applied Intelligence",
    headline: "Practical AI pipelines that save real hours.",
    description:
      "We ship NLP summarizers, predictive ML classifiers, custom chatbots, and business process automation designed around measurable operational bottlenecks.",
    highlights: [
      "Transformer NLP & document intelligence",
      "XGBoost & Scikit-learn predictive APIs",
      "Smart lead routing & WhatsApp/email flows",
      "Human-in-the-loop validation & audit logs",
    ],
    stack: ["Python", "PyTorch", "TensorFlow", "FastAPI", "BART", "XGBoost"],
    href: "/portfolio/legal-document-summarizer",
    cta: "Inspect AI Case Study",
    variant: "neural",
    metricsPreview: [
      { label: "Inference", value: "FastAPI / PyTorch" },
      { label: "Evaluation", value: "ROUGE / CV" },
      { label: "Workflows", value: "Automated" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    icon: Smartphone,
    eyebrow: "iOS & Android Engineering",
    headline: "Cross-platform mobile apps built to feel native.",
    description:
      "Smooth gesture-driven applications built with Flutter or React Native, backed by reliable APIs, push notifications, and disciplined QA before store release.",
    highlights: [
      "Android & iOS from unified codebases",
      "E-commerce, enterprise & healthcare apps",
      "Secure auth, offline caching & push alerts",
      "Play Store & App Store launch support",
    ],
    stack: ["Flutter", "React Native", "TypeScript", "Firebase", "REST APIs"],
    href: "/services/app-development",
    cta: "Explore App Development",
    variant: "orbit",
    metricsPreview: [
      { label: "Platforms", value: "iOS + Android" },
      { label: "Target Feel", value: "60fps Fluid" },
      { label: "Sync", value: "Realtime API" },
    ],
  },
  {
    id: "commerce",
    label: "E-Commerce & ERP",
    icon: ShoppingBag,
    eyebrow: "Storefronts & Operations",
    headline: "High-converting stores tied to clean backends.",
    description:
      "Launch fast Shopify or WooCommerce stores, bespoke configurators with instant PDF quotes, or boutique ERP platforms tracking orders end to end.",
    highlights: [
      "Shopify & WooCommerce customization",
      "Interactive product configurators & PDFs",
      "Inventory, billing & customer order flows",
      "Product schema & checkout CRO audits",
    ],
    stack: ["Shopify", "WooCommerce", "WordPress", "SQL", "SQLAlchemy"],
    href: "/portfolio/aashima-erp",
    cta: "See Aashima ERP",
    variant: "tunnel",
    metricsPreview: [
      { label: "Storefronts", value: "Shopify / WP" },
      { label: "Operations", value: "Custom ERP" },
      { label: "Conversion", value: "CRO Ready" },
    ],
  },
  {
    id: "growth",
    label: "SEO & Paid Growth",
    icon: TrendingUp,
    eyebrow: "Search, AEO, GEO & Ads",
    headline: "Discoverable in Google, AI Overviews & feeds.",
    description:
      "Full-funnel acquisition connecting Technical SEO, AI answer engine optimization, Google Ads, and Meta Ads with server-side Conversions API hygiene.",
    highlights: [
      "On-page, off-page, local & technical SEO",
      "AEO & GEO entity optimization",
      "Google Search, YouTube & PMax campaigns",
      "Meta Pixel + server-side CAPI tracking",
    ],
    stack: ["GA4", "Search Console", "Google Ads", "Meta CAPI", "Schema.org"],
    href: "/services/seo",
    cta: "Explore SEO & Growth",
    variant: "bars",
    metricsPreview: [
      { label: "Search", value: "SEO + AEO/GEO" },
      { label: "Paid", value: "Google + Meta" },
      { label: "Policy", value: "Zero Fake Claims" },
    ],
  },
  {
    id: "creative",
    label: "Creative & Motion",
    icon: Film,
    eyebrow: "Production Studio",
    headline: "Visual storytelling that stops the scroll.",
    description:
      "Bold editorial brand identities, high-retention Reels and YouTube Shorts, color grading, motion graphics, VFX, and AI-assisted production workflows.",
    highlights: [
      "Instagram Reels & YouTube Shorts editing",
      "Product ads, promos & corporate films",
      "Motion graphics, VFX & color grading",
      "Social carousels, templates & brand kits",
    ],
    stack: ["Motion Graphics", "Color Grading", "Sound Design", "2D / 3D", "Figma"],
    href: "/services/video-editing",
    cta: "Explore Video Editing",
    variant: "orbit",
    metricsPreview: [
      { label: "Formats", value: "9:16 • 16:9" },
      { label: "Pipeline", value: "Edit → Grade" },
      { label: "Identity", value: "Systemized" },
    ],
  },
];

export function WebkulEcosystemSection() {
  const [activeId, setActiveId] = useState<string>("web");
  const current = ECOSYSTEM_TABS.find((t) => t.id === activeId) ?? ECOSYSTEM_TABS[0];

  return (
    <section className="relative overflow-hidden bg-[#F5F5F5] text-[#080808] py-20 lg:py-28 editorial-grid-light">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#080808]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em]">
                Interactive Solutions Ecosystem
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.96] tracking-tight">
              One studio. <span className="bg-[#FFDA00] px-2">Six connected</span> engines.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#444]">
            Switch platforms below to inspect how Jyntra combines software, AI, commerce, growth,
            and creative craft into unified business systems.
          </p>
        </div>

        {/* Webkul-Style Tab Bar */}
        <div className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-black/10 bg-white p-2 shadow-sm">
          {ECOSYSTEM_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer",
                  active
                    ? "bg-[#080808] text-[#FFDA00] shadow-md"
                    : "text-[#444] hover:bg-[#F5F5F5] hover:text-[#080808]"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-black/12 bg-[#080808] p-6 sm:p-8 lg:grid-cols-12 lg:p-10 text-white shadow-2xl"
          >
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA00]">
                  {current.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-[1.04] text-white">
                  {current.headline}
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#CCCCCC]">
                  {current.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#EEEEEE]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00] mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#FFDA00]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
                >
                  {current.cta} <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(current.label)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
                >
                  Scope This Build
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050505]">
                <RealVideo key={current.id} variant={current.variant} />
                <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/75 border border-white/15 px-3 py-1 font-mono text-[10px] font-bold text-[#FFDA00]">
                  ILLUSTRATIVE FOOTAGE
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {current.metricsPreview.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/10 bg-[#141414] p-4"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A5A5A5]">
                      {m.label}
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#FFDA00]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

const AUTOMATION_FLOWS = [
  {
    id: "lead-flow",
    label: "Lead & CRM Routing",
    steps: [
      { icon: Zap, title: "Form Brief", desc: "Validated frontend + Zod API" },
      { icon: ShieldCheck, title: "Spam Gate", desc: "Honeypot + server checks" },
      { icon: Database, title: "Persist", desc: "Stored in DB / Admin CRM" },
      { icon: ArrowUpRight, title: "Notify", desc: "Email + summary export" },
    ],
  },
  {
    id: "ai-nlp",
    label: "Legal NLP Pipeline",
    steps: [
      { icon: Globe, title: "Raw Document", desc: "Dense contract text input" },
      { icon: GitBranch, title: "NLTK Chunk", desc: "Clean & segment tokens" },
      { icon: Cpu, title: "BART Model", desc: "PyTorch transformer pass" },
      { icon: CheckCircle2, title: "Brief + ROUGE", desc: "Concise scored summary" },
    ],
  },
  {
    id: "qr-auth",
    label: "Geofenced Attendance",
    steps: [
      { icon: Zap, title: "Session Start", desc: "JWT-authenticated host" },
      { icon: Cpu, title: "Rotating QR", desc: "Time-bound signed token" },
      { icon: ShieldCheck, title: "Geo Check", desc: "Device proximity verified" },
      { icon: Database, title: "Firestore Log", desc: "Real-time record saved" },
    ],
  },
];

export function AiWorkflowLab() {
  const [flowId, setFlowId] = useState("lead-flow");
  const active = AUTOMATION_FLOWS.find((f) => f.id === flowId) ?? AUTOMATION_FLOWS[0];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0D0D0D] py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFDA00]">
              Automation &amp; AI Lab
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Interactive <span className="text-[#FFDA00]">pipeline blueprints.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {AUTOMATION_FLOWS.map((flow) => (
              <button
                key={flow.id}
                type="button"
                onClick={() => setFlowId(flow.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer",
                  flowId === flow.id
                    ? "border-[#FFDA00] bg-[#FFDA00] text-[#080808]"
                    : "border-white/15 bg-[#121212] text-[#A5A5A5] hover:text-white"
                )}
              >
                {flow.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4 relative"
          >
            {active.steps.map((step, idx) => (
              <div
                key={step.title}
                className="spotlight-card group relative rounded-2xl border border-white/12 bg-[#121212] p-6 hover:border-[#FFDA00]/65 transition-colors"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFDA00] text-[#080808]">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-2xl font-black text-white/15 group-hover:text-[#FFDA00]/50 transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#A5A5A5]">{step.desc}</p>
                {idx < active.steps.length - 1 && (
                  <div className="hidden md:block absolute -right-2.5 top-1/2 z-10 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-t-2 border-r-2 border-[#FFDA00]" />
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
