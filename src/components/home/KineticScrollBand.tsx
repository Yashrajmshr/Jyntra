"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function KineticScrollBand() {
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !row1Ref.current || !row2Ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        row1Ref.current,
        { xPercent: -4 },
        {
          xPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        row2Ref.current,
        { xPercent: -22 },
        {
          xPercent: -2,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Jyntra Capabilities Banner"
      className="relative overflow-hidden border-y border-black/10 bg-[#FFDA00] py-8 sm:py-12 select-none"
    >
      <div
        ref={row1Ref}
        className="flex w-max items-center gap-8 font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#080808] whitespace-nowrap"
      >
        <span>BUILD</span>
        <span className="text-transparent" style={{ WebkitTextStroke: "2px #080808" }}>AUTOMATE</span>
        <span>DESIGN</span>
        <span className="text-transparent" style={{ WebkitTextStroke: "2px #080808" }}>SCALE</span>
        <span>BUILD</span>
        <span className="text-transparent" style={{ WebkitTextStroke: "2px #080808" }}>AUTOMATE</span>
        <span>DESIGN</span>
        <span className="text-transparent" style={{ WebkitTextStroke: "2px #080808" }}>SCALE</span>
      </div>

      <div
        ref={row2Ref}
        className="mt-2 flex w-max items-center gap-8 font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-wider text-[#080808]/80 whitespace-nowrap"
      >
        <span>• NEXT.JS &amp; REACT</span>
        <span>• AI &amp; MACHINE LEARNING</span>
        <span>• FLUTTER &amp; RN</span>
        <span>• SEO / AEO / GEO</span>
        <span>• GOOGLE &amp; META ADS</span>
        <span>• MOTION &amp; VFX</span>
        <span>• NEXT.JS &amp; REACT</span>
        <span>• AI &amp; MACHINE LEARNING</span>
      </div>
    </section>
  );
}
