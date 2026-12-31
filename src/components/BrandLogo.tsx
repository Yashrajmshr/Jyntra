"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  tone?: "dark" | "light";
}

export function BrandLogo({ className, compact = false, tone = "dark" }: BrandLogoProps) {
  const textColor = tone === "dark" ? "text-white" : "text-[#080808]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <motion.svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        whileHover={{ rotate: 6, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#FFDA00" />
        {/* Geometric J mark */}
        <path
          d="M25.5 9.5V22.5C25.5 27.1944 21.6944 31 17 31C13.6863 31 11 29.0294 10 26.2L14.5 24.3C14.95 25.65 15.9 26.5 17.2 26.5C19.35 26.5 20.6 25.05 20.6 22.4V9.5H25.5Z"
          fill="#080808"
        />
        <rect x="27" y="9.5" width="4" height="4" rx="1" fill="#080808" />
        <path d="M10 9.5H18V14H10V9.5Z" fill="#080808" />
      </motion.svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl font-extrabold tracking-[0.14em] uppercase transition-colors",
              textColor
            )}
          >
            JYNTRA
          </span>
          <span className="text-[9px] font-semibold tracking-[0.26em] text-[#FFDA00] uppercase mt-0.5">
            Tech • AI • Growth
          </span>
        </span>
      )}
    </span>
  );
}
