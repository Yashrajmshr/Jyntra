"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Smartphone,
  Play,
  Pause,
  Maximize2,
  X,
  BarChart3,
  Heart,
  MessageCircle,
  Bookmark,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function LaptopMobileMockup() {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="rounded-3xl border border-white/15 bg-[#121212] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
            Responsive Preview
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-white">
            Adaptive Web &amp; System Architecture
          </h3>
        </div>
        <div className="inline-flex rounded-full border border-white/15 bg-[#080808] p-1">
          <button
            type="button"
            onClick={() => setView("desktop")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              view === "desktop" ? "bg-[#FFDA00] text-[#080808]" : "text-[#A5A5A5] hover:text-white"
            )}
          >
            <Laptop className="h-3.5 w-3.5" /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setView("mobile")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              view === "mobile" ? "bg-[#FFDA00] text-[#080808]" : "text-[#A5A5A5] hover:text-white"
            )}
          >
            <Smartphone className="h-3.5 w-3.5" /> Mobile
          </button>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className={cn(
            "overflow-hidden rounded-2xl border-2 border-white/20 bg-[#080808] shadow-2xl",
            view === "desktop" ? "w-full max-w-2xl" : "w-64 rounded-[2rem]"
          )}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#171717] px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFDA00]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            </div>
            <span className="font-mono text-[10px] text-[#A5A5A5]">
              {view === "desktop" ? "app.yourbrand.in" : "390px • Mobile"}
            </span>
          </div>
          <div className={cn("p-5 grid gap-3", view === "desktop" ? "grid-cols-3" : "grid-cols-1")}>
            <div className={cn("rounded-xl bg-[#FFDA00] p-4 text-[#080808]", view === "desktop" && "col-span-2")}>
              <p className="text-[10px] font-extrabold uppercase tracking-wider">SSR + Edge Ready</p>
              <p className="mt-2 font-display text-lg font-bold leading-tight">
                Fast, semantic, SEO-first frontend architecture.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
              <p className="text-[10px] font-bold uppercase text-[#FFDA00]">API Layer</p>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-4/5 rounded bg-white/20" />
                <div className="h-2 w-3/5 rounded bg-[#FFDA00]/60" />
                <div className="h-2 w-full rounded bg-white/15" />
              </div>
            </div>
            <div className={cn("rounded-xl border border-white/10 bg-[#141414] p-4", view === "desktop" && "col-span-3")}>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#A5A5A5]">
                <span>PostgreSQL / Firestore / MongoDB</span>
                <span className="text-[#FFDA00]">Automation Connected</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function Smartphone3DMockup() {
  const [tilt, setTilt] = useState({ rx: 6, ry: -12 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 18, ry: px * 22 });
  };

  const screens = [
    { label: "Dashboard", metric: "Live Sync", tone: "bg-[#FFDA00] text-[#080808]" },
    { label: "Orders & CRM", metric: "API Ready", tone: "bg-[#1A1A1A] text-white" },
    { label: "AI Assistant", metric: "Contextual", tone: "bg-[#1A1A1A] text-white" },
    { label: "Push Alerts", metric: "FCM / APNs", tone: "bg-white text-[#080808]" },
  ];

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 6, ry: -12 })}
      className="flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#111111] p-10 [perspective:1200px]"
    >
      <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFDA00]">
        Move cursor to rotate 3D device mockup
      </p>
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        className="relative h-[460px] w-[240px] rounded-[2.6rem] border-[6px] border-[#2B2B2B] bg-[#080808] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-[#1C1C1C]" />
        <div className="h-[385px] overflow-hidden rounded-[1.8rem] bg-[#121212] p-3">
          <div className="text-[10px] font-mono font-bold text-[#FFDA00] mb-2">
            JYNTRA MOBILE UI
          </div>
          <motion.div
            animate={{ y: [0, -140, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="space-y-3"
          >
            {screens.concat(screens[0]).map((s, idx) => (
              <div
                key={`${s.label}-${idx}`}
                className={cn("rounded-2xl border border-white/10 p-4", s.tone)}
              >
                <p className="text-[10px] font-bold uppercase opacity-75">{s.metric}</p>
                <p className="mt-1 font-display text-lg font-bold">{s.label}</p>
                <div className="mt-3 h-1.5 w-3/4 rounded-full bg-current opacity-25" />
                <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-current opacity-15" />
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function MarketingFunnelDashboard({ title = "Campaign Funnel Preview" }: { title?: string }) {
  const [period, setPeriod] = useState<"30d" | "90d">("30d");

  const data =
    period === "30d"
      ? [
          { stage: "Impressions", value: "Sample: 48,000", pct: 100 },
          { stage: "Clicks", value: "Sample: 2,400", pct: 68 },
          { stage: "Landing Views", value: "Sample: 1,920", pct: 52 },
          { stage: "Qualified Leads", value: "Sample: 118", pct: 28 },
        ]
      : [
          { stage: "Impressions", value: "Sample: 142,000", pct: 100 },
          { stage: "Clicks", value: "Sample: 7,350", pct: 74 },
          { stage: "Landing Views", value: "Sample: 6,010", pct: 59 },
          { stage: "Qualified Leads", value: "Sample: 374", pct: 34 },
        ];

  return (
    <div className="rounded-3xl border border-white/15 bg-[#121212] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFDA00] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#080808]">
            <BarChart3 className="h-3 w-3" /> Sample Demonstration Data
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{title}</h3>
        </div>
        <div className="inline-flex rounded-full border border-white/15 bg-[#080808] p-1">
          {(["30d", "90d"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-bold uppercase cursor-pointer",
                period === p ? "bg-[#FFDA00] text-[#080808]" : "text-[#A5A5A5] hover:text-white"
              )}
            >
              {p} View
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs text-[#A5A5A5]">
        Illustrative dashboard structure showing how we visualize funnel drop-offs and lead quality. Numbers above are strictly simulated sample figures—not actual client results.
      </p>

      <div className="mt-6 space-y-4">
        {data.map((row) => (
          <div key={row.stage}>
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
              <span className="text-white">{row.stage}</span>
              <span className="font-mono text-[#FFDA00]">{row.value}</span>
            </div>
            <div className="h-8 w-full overflow-hidden rounded-lg bg-[#080808] border border-white/10">
              <motion.div
                initial={false}
                animate={{ width: `${row.pct}%` }}
                transition={{ duration: 0.45 }}
                className="h-full bg-gradient-to-r from-[#FFDA00] to-[#C9AD00]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SocialFeedMockup() {
  const cards = [
    { handle: "@brand.concept", tag: "Carousel", title: "Hook → Value → Save", img: "/images/concept-social.webp" },
    { handle: "@brand.concept", tag: "Reel 9:16", title: "Kinetic Product Cut", img: "/images/concept-reels.webp" },
    { handle: "@brand.concept", tag: "Drop Ad", title: "Editorial Launch Frame", img: "/images/concept-fashion.webp" },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {cards.map((c) => (
        <div
          key={c.title}
          className="overflow-hidden rounded-2xl border border-white/15 bg-[#121212]"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-xs font-bold text-white">{c.handle}</span>
            <span className="rounded bg-[#FFDA00] px-2 py-0.5 text-[10px] font-extrabold text-[#080808] uppercase">
              {c.tag}
            </span>
          </div>
          <div className="aspect-[4/5] w-full overflow-hidden bg-[#080808]">
            <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-[#CCCCCC]">
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 hover:text-[#FFDA00]" />
              <MessageCircle className="h-4 w-4 hover:text-[#FFDA00]" />
            </div>
            <Bookmark className="h-4 w-4 hover:text-[#FFDA00]" />
          </div>
          <div className="px-4 pb-4 text-xs text-[#A5A5A5]">
            <strong className="text-white">{c.title}</strong> • Sample mockup creative
          </div>
        </div>
      ))}
    </div>
  );
}

export function MetaPixelDiagram() {
  return (
    <div className="rounded-3xl border border-white/15 bg-[#121212] p-6 sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
        Tracking Architecture
      </p>
      <h3 className="mt-1 font-display text-2xl font-bold text-white">
        Browser Pixel + Server Conversions API (Deduplicated)
      </h3>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            icon: Layers,
            step: "01. Browser Event",
            desc: "Meta Pixel captures ViewContent, Lead, InitiateCheckout & Purchase with unique event_id.",
          },
          {
            icon: ShieldCheck,
            step: "02. Server CAPI",
            desc: "Your backend mirrors events securely over HTTPS with hashed match keys when consented.",
          },
          {
            icon: BarChart3,
            step: "03. Deduplicated Signal",
            desc: "Events Manager merges matching event_ids for cleaner CPL, CPA & ROAS feedback.",
          },
        ].map((item) => (
          <div key={item.step} className="rounded-2xl border border-white/10 bg-[#080808] p-5">
            <item.icon className="h-6 w-6 text-[#FFDA00]" />
            <h4 className="mt-3 font-display text-lg font-bold text-white">{item.step}</h4>
            <p className="mt-2 text-xs leading-relaxed text-[#A5A5A5]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VideoBeforeAfterSlider() {
  const [split, setSplit] = useState(50);
  const [playing, setPlaying] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/15 bg-[#121212] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
              Interactive Color Grading Comparison
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">
              Raw Log Footage vs Graded Final Output
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Pause Motion" : "Play Motion"}
            </button>
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              aria-label="Open fullscreen preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808] select-none">
          {/* Graded layer (full background) */}
          <img
            src="/images/real-video.jpg"
            alt="Graded final frame preview"
            className={cn("h-full w-full object-cover saturate-125 contrast-110", playing && "animate-kenburns")}
          />
          {/* Raw ungraded layer clipped by slider */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${split}%` }}
          >
            <img
              src="/images/real-video.jpg"
              alt="Flat ungraded raw frame preview"
              className={cn("h-full w-full max-w-none object-cover grayscale brightness-90 contrast-75", playing && "animate-kenburns")}
              style={{ width: `${split === 0 ? 100 : 10000 / split}%` }}
            />
          </div>

          {/* Vertical divider */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#FFDA00]"
            style={{ left: `${split}%` }}
          />
          <span className="absolute top-3 left-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold uppercase text-white">
            RAW / LOG
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-[#FFDA00] px-3 py-1 text-[10px] font-extrabold uppercase text-[#080808]">
            GRADED
          </span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <span className="text-xs font-semibold text-[#A5A5A5]">Drag to compare:</span>
          <input
            type="range"
            min={10}
            max={90}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Color grading before and after slider"
            className="flex-1 accent-[#FFDA00] cursor-pointer"
          />
          <span className="font-mono text-xs text-[#FFDA00]">{split}%</span>
        </div>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label="Close fullscreen preview"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#FFDA00] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src="/images/real-video.jpg"
            alt="Fullscreen editing frame"
            className="max-h-[85vh] w-auto rounded-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
