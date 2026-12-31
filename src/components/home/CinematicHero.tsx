"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Pause,
  X,
  Film,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { MagneticWrap, SplitChars } from "@/components/MotionPrimitives";
import { MotionReelCanvas, type ReelVariant } from "@/components/home/MotionReelCanvas";
import { RealVideo } from "@/components/home/RealVideo";

interface HeroScene {
  id: string;
  label: string;
  subtitle: string;
  code: string;
  variant: ReelVariant;
  cardImage: string;
  cardTitle: string;
  cardMeta: string;
  icon: React.ComponentType<{ className?: string }>;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: "engineering",
    label: "Software Engineering",
    subtitle: "Full-stack platforms, ERPs, APIs & high-speed web experiences",
    code: "01 / 04",
    variant: "tunnel",
    cardImage: "/images/real-dev.jpg",
    cardTitle: "Next.js • ERP • Cloud APIs",
    cardMeta: "Full-Stack Architecture",
    icon: Layers,
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    subtitle: "Applied NLP, machine learning pipelines & business automation",
    code: "02 / 04",
    variant: "neural",
    cardImage: "/images/real-ai.jpg",
    cardTitle: "PyTorch • BART • XGBoost",
    cardMeta: "AI & Automation Lab",
    icon: Cpu,
  },
  {
    id: "growth",
    label: "Performance Marketing",
    subtitle: "SEO, AEO/GEO, Google Ads, Meta Ads & measurable funnels",
    code: "03 / 04",
    variant: "bars",
    cardImage: "/images/real-dm.jpg",
    cardTitle: "AI SEO • Google & Meta Ads",
    cardMeta: "Growth & Signal Systems",
    icon: TrendingUp,
  },
  {
    id: "creative",
    label: "Creative & Motion",
    subtitle: "Campaign art direction, Reels, Shorts, VFX & product visuals",
    code: "04 / 04",
    variant: "orbit",
    cardImage: "/images/real-video.jpg",
    cardTitle: "Reels • VFX • Color Grading",
    cardMeta: "Creative Production",
    icon: Sparkles,
  },
];

export function CinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [reelIdx, setReelIdx] = useState(0);
  const [showreelPaused, setShowreelPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeScene = HERO_SCENES[activeIndex];

  useEffect(() => {
    if (paused || showreelOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5800);
    return () => window.clearInterval(id);
  }, [paused, showreelOpen]);

  useEffect(() => {
    if (!showreelOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowreelOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [showreelOpen]);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <section
      aria-label="Jyntra Hero Showcase"
      onMouseMove={handleHeroMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="relative flex min-h-[calc(100vh-110px)] w-full flex-col justify-between overflow-hidden bg-[#080808] text-white"
    >
      {/* Full-bleed 60fps Generative Cinema Canvas */}
      <div className="absolute inset-0">
        <MotionReelCanvas variant={activeScene.variant} paused={paused} />
      </div>

      {/* Atmospheric Vignette & Subtle Grain */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/62 to-[#080808]/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 film-grain opacity-60" aria-hidden="true" />

      {/* Top Status Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8 pt-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FFDA00]/35 bg-[#080808]/75 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFDA00] animate-pulse-ring" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFDA00]" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white">
            Technology • AI • Digital Marketing
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="hidden sm:flex items-center gap-3 rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-xs backdrop-blur-md"
          >
            <span className="font-mono font-bold text-[#FFDA00]">{activeScene.code}</span>
            <span className="text-white/90">{activeScene.label}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Split Main Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 py-12 lg:py-14">
        {/* Left Oversized Headline */}
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.9rem,7.2vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.04em] uppercase">
            <span className="block text-white">
              <SplitChars text="WE BUILD" />{" "}
              <span className="text-[#FFDA00]">
                <SplitChars text="BRANDS" />
              </span>
            </span>
            <span className="block mt-1">
              <span className="text-white">THAT</span>{" "}
              <span className="text-[#FFDA00]">MOVE.</span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D4D4D4]"
          >
            Jyntra brings software engineering, artificial intelligence, creative production, and
            performance marketing together to build digital products and campaigns that help
            businesses grow.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticWrap>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#080808] shadow-yellow-glow hover:bg-white transition-colors"
              >
                Explore Services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
              >
                Start a Project
              </Link>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => {
                setReelIdx(activeIndex);
                setShowreelPaused(false);
                setShowreelOpen(true);
              }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-5 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors cursor-pointer"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFDA00] text-[#080808]">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </span>
              Watch Showreel
            </button>
          </motion.div>

          {/* Honest Scope Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
            {[
              { value: "08", label: "Service Suites" },
              { value: "07", label: "Team Builds" },
              { value: "17+", label: "Tech Platforms" },
              { value: "09", label: "Process Stages" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-md"
              >
                <p className="font-display text-2xl font-bold text-[#FFDA00]">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A5A5A5]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive 3D Floating Showcase Card */}
        <div className="hidden lg:block lg:col-span-5 [perspective:1200px]">
          <motion.div
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
            className="animate-float"
          >
            <div className="conic-glow-border shadow-yellow-glow">
              <div className="conic-glow-inner p-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFDA00]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-[#FFDA00]">
                    JYNTRA / STOCK PREVIEW
                  </span>
                </div>

                <div className="relative mt-3 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#050505]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScene.id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45 }}
                      className="h-full w-full"
                    >
                      <RealVideo variant={activeScene.variant} poster={activeScene.cardImage} paused={paused || showreelOpen} />
                    </motion.div>
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFDA00]/20 to-transparent animate-scan" />
                </div>

                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
                      {activeScene.cardMeta}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-white">
                      {activeScene.cardTitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReelIdx(activeIndex);
                      setShowreelPaused(false);
                      setShowreelOpen(true);
                    }}
                    aria-label="Open showreel preview"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFDA00] text-[#080808] hover:bg-white transition-colors cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scene Switcher & Playback Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#080808]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 sm:px-6 lg:px-8 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-6">
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col items-start text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isActive ? "text-[#FFDA00]" : "text-[#777]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isActive ? "text-white" : "text-[#A5A5A5] group-hover:text-white"
                      }`}
                    >
                      {scene.label}
                    </span>
                  </div>
                  <div className="mt-2 h-[2px] w-full sm:w-32 bg-white/15 overflow-hidden">
                    <motion.div
                      key={`${scene.id}-${isActive}-${paused}`}
                      initial={{ width: "0%" }}
                      animate={{ width: isActive ? "100%" : "0%" }}
                      transition={
                        isActive && !paused ? { duration: 5.8, ease: "linear" } : { duration: 0.2 }
                      }
                      className="h-full bg-[#FFDA00]"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length)
              }
              aria-label="Previous hero scene"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Resume hero animation" : "Pause hero animation"}
              className="flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-3.5 text-xs font-bold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? "Play" : "Pause"}
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length)}
              aria-label="Next hero scene"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Showreel Cinema Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowreelOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Jyntra Agency Showreel"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-[#FFDA00]/45 bg-[#0A0A0A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                  <Film className="h-4 w-4" />
                  Jyntra Showreel • Illustrative Stock Footage
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowreelPaused((value) => !value)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-xs font-bold text-white hover:border-[#FFDA00]"
                    aria-label={showreelPaused ? "Play showreel" : "Pause showreel"}
                  >
                    {showreelPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    {showreelPaused ? "Play" : "Pause"}
                  </button>
                  <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  aria-label="Close showreel"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFDA00] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050505]">
                <RealVideo key={reelIdx} variant={HERO_SCENES[reelIdx].variant} paused={showreelPaused} userInitiated loop={false} onEnded={() => setReelIdx((prev) => (prev + 1) % HERO_SCENES.length)} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#FFDA00]">
                      CHAPTER {HERO_SCENES[reelIdx].code}
                    </p>
                    <h3 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-white">
                      {HERO_SCENES[reelIdx].label}
                    </h3>
                    <p className="mt-1 text-sm text-[#CCCCCC]">{HERO_SCENES[reelIdx].subtitle}</p>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setShowreelOpen(false)}
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808]"
                  >
                    Start a Project <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10">
                {HERO_SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => { setReelIdx(idx); setShowreelPaused(false); }}
                    className={`px-4 py-3 text-left text-xs font-bold transition-colors cursor-pointer ${
                      reelIdx === idx
                        ? "bg-[#FFDA00] text-[#080808]"
                        : "bg-[#0D0D0D] text-[#A5A5A5] hover:text-white"
                    }`}
                  >
                    0{idx + 1}. {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
