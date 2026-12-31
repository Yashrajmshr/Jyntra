"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Pause, Maximize2, X, Film, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { RealVideo, footageDuration } from "@/components/home/RealVideo";

export type ReelVariant = "tunnel" | "neural" | "bars" | "orbit";

export function MotionReelCanvas({
  variant,
  paused = false,
  className,
}: {
  variant: ReelVariant;
  paused?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(canvas.clientWidth, 1);
      const h = Math.max(canvas.clientHeight, 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Deep cinematic base
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#050505");
      bg.addColorStop(0.55, "#0B0B0B");
      bg.addColorStop(1, "#141206");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Ambient volumetric spotlight
      const spX = w * (0.5 + Math.sin(t * 0.4) * 0.18);
      const spY = h * (0.46 + Math.cos(t * 0.35) * 0.1);
      const glow = ctx.createRadialGradient(spX, spY, 8, spX, spY, Math.max(w, h) * 0.62);
      glow.addColorStop(0, "rgba(255,218,0,0.22)");
      glow.addColorStop(0.5, "rgba(255,218,0,0.05)");
      glow.addColorStop(1, "rgba(8,8,8,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      if (variant === "tunnel") {
        // 3D perspective hyper-grid corridor
        const cx = w / 2;
        const cy = h / 2;
        const rings = 11;
        for (let i = 0; i < rings; i++) {
          const z = ((i / rings + t * 0.09) % 1);
          const scale = Math.pow(z, 1.9);
          const rw = w * scale * 1.15;
          const rh = h * scale * 1.15;
          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(255,218,0,${0.12 + z * 0.65})`
              : `rgba(255,255,255,${0.05 + z * 0.25})`;
          ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
          ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
        }
        // Perspective corner lines
        ctx.strokeStyle = "rgba(255,218,0,0.22)";
        ctx.lineWidth = 1;
        [[0, 0], [w, 0], [w, h], [0, h]].forEach(([x, y]) => {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(x, y);
          ctx.stroke();
        });
        // Floating UI shards
        for (let k = 0; k < 5; k++) {
          const angle = t * 0.55 + k * 1.25;
          const px = cx + Math.cos(angle) * (w * 0.24);
          const py = cy + Math.sin(angle * 1.1) * (h * 0.19);
          ctx.fillStyle = k % 2 === 0 ? "#FFDA00" : "rgba(255,255,255,0.85)";
          ctx.fillRect(px - 10, py - 2, 20, 4);
        }
      } else if (variant === "neural") {
        // Rotating 3D sphere neural lattice
        const cx = w / 2;
        const cy = h / 2;
        const radius = Math.min(w, h) * 0.34;
        const pts: { x: number; y: number; z: number }[] = [];
        const total = 38;
        for (let i = 0; i < total; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i + t * 0.45;
          const x3 = Math.sin(phi) * Math.cos(theta);
          const y3 = Math.cos(phi);
          const z3 = Math.sin(phi) * Math.sin(theta);
          const rotY = y3 * Math.cos(0.4) - z3 * Math.sin(0.4);
          const rotZ = y3 * Math.sin(0.4) + z3 * Math.cos(0.4);
          pts.push({ x: cx + x3 * radius, y: cy + rotY * radius, z: rotZ });
        }
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
            if (d < radius * 0.62) {
              const depth = ((pts[i].z + pts[j].z) / 2 + 1) / 2;
              ctx.strokeStyle = `rgba(255,218,0,${0.05 + depth * 0.38})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.stroke();
            }
          }
        }
        pts.forEach((p, idx) => {
          const depth = (p.z + 1) / 2;
          ctx.fillStyle = idx % 4 === 0 ? "#FFDA00" : `rgba(255,255,255,${0.25 + depth * 0.7})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 + depth * 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (variant === "bars") {
        // Dynamic kinetic equalizer & rising growth waves
        const cols = 28;
        const gap = w / (cols + 2);
        for (let i = 0; i < cols; i++) {
          const phase = t * 1.8 + i * 0.38;
          const amp = (Math.sin(phase) * 0.5 + 0.5) * 0.6 + (i / cols) * 0.25;
          const bh = Math.max(14, amp * h * 0.62);
          const bx = gap * (i + 1);
          const by = h * 0.82 - bh;
          ctx.fillStyle = i % 4 === 0 ? "#FFDA00" : "rgba(255,255,255,0.22)";
          ctx.fillRect(bx, by, gap * 0.55, bh);
        }
        // Flowing golden curve
        ctx.beginPath();
        ctx.strokeStyle = "#FFDA00";
        ctx.lineWidth = 3;
        for (let x = 0; x <= w; x += 10) {
          const prog = x / w;
          const y = h * 0.75 - prog * h * 0.45 + Math.sin(x * 0.025 + t * 2) * 16;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        // Cinema orbital rings + sweeping lens flare
        const cx = w / 2;
        const cy = h / 2;
        for (let r = 1; r <= 6; r++) {
          const rad = (Math.min(w, h) * 0.08) * r;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (r % 2 === 0 ? 0.35 : -0.28) + r);
          ctx.beginPath();
          ctx.ellipse(0, 0, rad * 1.25, rad * 0.68, 0.2 * r, 0, Math.PI * 1.65);
          ctx.strokeStyle = r % 2 === 0 ? "#FFDA00" : "rgba(255,255,255,0.32)";
          ctx.lineWidth = r === 2 || r === 4 ? 2.4 : 1.1;
          ctx.stroke();
          // Orbiting glowing bead
          ctx.fillStyle = "#FFDA00";
          ctx.beginPath();
          ctx.arc(rad * 1.25, 0, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        // Center pulsing core
        const coreR = 14 + Math.sin(t * 3) * 4;
        ctx.fillStyle = "#FFDA00";
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cinema scanline overlay
      const scanY = ((t * 95) % (h + 40)) - 20;
      ctx.fillStyle = "rgba(255,218,0,0.08)";
      ctx.fillRect(0, scanY, w, 2);

      if (!paused && !prefersReduced) {
        t += 0.016;
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant, paused]);

  return <canvas ref={ref} className={cn("block h-full w-full", className)} aria-hidden="true" />;
}

interface ReelCardItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  variant: ReelVariant;
  tags: string[];
  href: string;
}

const REEL_ITEMS: ReelCardItem[] = [
  {
    id: "reel-web",
    code: "01",
    title: "Digital Platforms & 3D Web",
    subtitle: "High-speed Next.js storefronts, interactive portals & ERP architectures.",
    variant: "tunnel",
    tags: ["Next.js", "GSAP", "Full-Stack"],
    href: "/services/website-development",
  },
  {
    id: "reel-ai",
    code: "02",
    title: "AI Neural & Automation Lab",
    subtitle: "BART NLP summarization, XGBoost models & autonomous workflows.",
    variant: "neural",
    tags: ["PyTorch", "FastAPI", "NLP"],
    href: "/portfolio/legal-document-summarizer",
  },
  {
    id: "reel-growth",
    code: "03",
    title: "Growth & Signal Analytics",
    subtitle: "SEO/AEO/GEO visibility, Google Ads, Meta CAPI & funnel velocity.",
    variant: "bars",
    tags: ["SEO / GEO", "Paid Media", "CRO"],
    href: "/services/digital-marketing",
  },
  {
    id: "reel-cinema",
    code: "04",
    title: "Motion, Reels & Brand Films",
    subtitle: "Kinetic typography, color grading, VFX, 2D/3D animation & ad cuts.",
    variant: "orbit",
    tags: ["Reels", "Grading", "VFX"],
    href: "/services/video-editing",
  },
];

export function CinemaReelTheater() {
  const [activeModal, setActiveModal] = useState<ReelCardItem | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [pausedModal, setPausedModal] = useState(false);
  useEffect(() => {
    if (!activeModal) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [activeModal]);

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#070707] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFDA00]/40 bg-[#FFDA00]/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFDA00]">
              <Film className="h-3.5 w-3.5" /> Interactive Motion Reel Theater
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.96] tracking-tight text-white">
              Watch how ideas turn into{" "}
              <span className="text-[#FFDA00]">kinetic systems.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#A5A5A5]">
              Explore real-world stock footage inspired by our capabilities. Open any reel to watch it in the
              theater with playback controls. Illustrative footage, not client work.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#121212] px-4 py-2 text-xs font-bold text-[#CCCCCC]">
            <Sparkles className="h-4 w-4 text-[#FFDA00]" />
            <span>Illustrative Stock Footage</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REEL_ITEMS.map((reel) => {
            const isPlaying = playingId === reel.id && !activeModal;
            return (
              <div
                key={reel.id}
                onMouseEnter={() => setPlayingId(reel.id)}
                onMouseLeave={() => setPlayingId(null)}
                className="group conic-glow-border"
              >
                <div className="conic-glow-inner overflow-hidden">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#080808]">
                    <RealVideo variant={reel.variant} paused={!isPlaying} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

                    {/* Top Cinema Timecode */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-black/70 border border-white/15 px-3 py-1 font-mono text-[10px] font-bold text-[#FFDA00] backdrop-blur-sm">
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full bg-[#FFDA00]",
                            isPlaying && "animate-pulse"
                          )}
                        />
                        REEL {reel.code} • STOCK PREVIEW
                      </span>
                      <span className="rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white/80">
                        {footageDuration(reel.variant)}
                      </span>
                    </div>

                    {/* Center Play Fullscreen Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(reel);
                        setPausedModal(false);
                      }}
                      aria-label={`Open ${reel.title} in fullscreen reel theater`}
                      className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFDA00] bg-black/65 text-[#FFDA00] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 hover:bg-[#FFDA00] hover:text-[#080808] cursor-pointer"
                    >
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    </button>

                    {/* Bottom Tags */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {reel.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal(reel);
                          setPausedModal(false);
                        }}
                        aria-label="Expand fullscreen"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                        {reel.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#A5A5A5]">{reel.subtitle}</p>
                    </div>
                    <Link
                      href={reel.href}
                      className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#FFDA00] hover:bg-[#FFDA00] hover:text-[#080808] transition-colors"
                      aria-label={`Explore ${reel.title}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Reel Theater Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeModal.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl overflow-hidden rounded-3xl border border-[#FFDA00]/45 bg-[#0A0A0A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#FFDA00] px-2.5 py-0.5 font-mono text-[10px] font-black text-[#080808]">
                    REEL {activeModal.code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">{activeModal.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPausedModal((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white hover:border-[#FFDA00] cursor-pointer"
                  >
                    {pausedModal ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    {pausedModal ? "Play" : "Pause"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Close reel"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFDA00] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#050505]">
                <RealVideo key={activeModal.id} variant={activeModal.variant} paused={pausedModal} userInitiated />
                <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="rounded-2xl bg-black/70 border border-white/15 px-5 py-4 backdrop-blur-md">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
                      Stock Footage Preview • {footageDuration(activeModal.variant)}
                    </p>
                    <p className="mt-1 text-sm text-white/90">{activeModal.subtitle}</p>
                  </div>
                  <Link
                    href={activeModal.href}
                    onClick={() => setActiveModal(null)}
                    className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
                  >
                    Explore Capability <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Quick Reel Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10">
                {REEL_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveModal(item);
                      setPausedModal(false);
                    }}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-bold transition-colors cursor-pointer",
                      activeModal.id === item.id
                        ? "bg-[#FFDA00] text-[#080808]"
                        : "bg-[#0D0D0D] text-[#A5A5A5] hover:text-white"
                    )}
                  >
                    {item.code}. {item.title}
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
