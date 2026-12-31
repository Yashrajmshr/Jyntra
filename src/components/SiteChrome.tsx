"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { MessageSquare, ArrowUp, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandLogo } from "@/components/BrandLogo";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

export function BrandPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("jyntra_intro_seen");
    if (prefersReduced || seen) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("jyntra_intro_seen", "1");
    }, 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <BrandLogo />
          </motion.div>
          <div className="mt-6 h-[2px] w-40 overflow-hidden bg-white/15">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 0.72, ease: "easeInOut" }}
              className="h-full w-full bg-[#FFDA00]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] origin-left bg-[#FFDA00] pointer-events-none"
      aria-hidden="true"
    />
  );
}

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, select, [role='button']");
      setActive(Boolean(interactive));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden lg:block rounded-full border border-[#FFDA00]/80 mix-blend-difference"
      animate={{
        x: pos.x - (active ? 22 : 9),
        y: pos.y - (active ? 22 : 9),
        width: active ? 44 : 18,
        height: active ? 44 : 18,
        backgroundColor: active ? "rgba(255,218,0,0.22)" : "rgba(255,218,0,0)",
      }}
      transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.3 }}
    />
  );
}

export function FloatingContactWidget() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="w-64 rounded-2xl border border-white/15 bg-[#121212] p-4 shadow-2xl"
          >
            <p className="font-display text-sm font-bold text-white">Start a conversation</p>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Direct response for software, AI, SEO, paid ads &amp; creative builds.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#FFDA00] px-3 py-2 text-xs font-bold text-[#080808] hover:bg-white transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Project Brief Form
              </Link>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" /> Email Jyntra
              </a>
              {siteConfig.whatsappNumber && (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" /> WhatsApp Chat
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#171717] text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle quick contact menu"
          aria-expanded={open}
          className="flex h-12 items-center gap-2 rounded-full bg-[#FFDA00] px-4 text-xs font-extrabold uppercase tracking-wider text-[#080808] shadow-lg shadow-black/40 hover:bg-white transition-colors cursor-pointer"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Let&apos;s Talk</span>
        </button>
      </div>
    </div>
  );
}
