"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 26 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({ children, className, strength = 0.22 }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.35 }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

export function SplitChars({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {text.split("").map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: Math.min(idx * 0.025, 0.55),
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function SectionEyebrow({
  label,
  tone = "dark",
}: {
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          tone === "dark" ? "bg-[#FFDA00]" : "bg-[#080808]"
        )}
      />
      <span
        className={cn(
          "text-[11px] font-extrabold uppercase tracking-[0.22em]",
          tone === "dark" ? "text-[#FFDA00]" : "text-[#080808]"
        )}
      >
        {label}
      </span>
    </div>
  );
}
