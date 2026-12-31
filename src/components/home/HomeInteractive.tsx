"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Plus, Minus, ChevronRight } from "lucide-react";
import type { ProjectItem } from "@/lib/types";
import { FAQ_ITEMS, PROCESS_STEPS } from "@/data/seed";
import { cn } from "@/lib/utils";
import { portfolioCover, hasIllustrativeCover } from "@/lib/portfolio-media";

export function PortfolioFilterGrid({
  projects,
  showAllLink = false,
}: {
  projects: ProjectItem[];
  showAllLink?: boolean;
}) {
  const candidateCategories = [
    "All Projects",
    "Web Development",
    "App Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Automation",
    "Digital Marketing",
    "Creative Design",
  ];

  // Only show categories that actually have matching projects!
  const populatedCategories = candidateCategories.filter((cat) => {
    if (cat === "All Projects") return projects.length > 0;
    return projects.some((p) => p.category === cat || p.tags.includes(cat));
  });

  const [selected, setSelected] = useState("All Projects");

  const filtered =
    selected === "All Projects"
      ? projects
      : projects.filter((p) => p.category === selected || p.tags.includes(selected));

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {populatedCategories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer",
                active
                  ? "border-[#FFDA00] bg-[#FFDA00] text-[#080808]"
                  : "border-white/15 bg-[#121212] text-[#A5A5A5] hover:border-white/40 hover:text-white"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Responsive Cards Grid */}
      <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className={cn(
                "spotlight-card group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/75 transition-all duration-300 hover:-translate-y-1",
                idx === 0 && selected === "All Projects" && showAllLink && "md:col-span-2 lg:col-span-2"
              )}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#080808]"
              >
                <img
                  src={portfolioCover(project.coverImage)}
                  loading="lazy"
                  decoding="async"
                  alt={hasIllustrativeCover(project.coverImage) ? `Illustrative scene for ${project.title}` : project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {hasIllustrativeCover(project.coverImage) && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-medium text-white">Illustrative cover</span>
                )}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#080808]/85 border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFDA00] backdrop-blur-sm">
                    {project.category}
                  </span>
                  {project.status === "In Development" && (
                    <span className="rounded-full bg-[#FFDA00] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#080808]">
                      In Development
                    </span>
                  )}
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A5A5A5]">
                  {project.attribution}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                  <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B5B5B5]">{project.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-[#DDDDDD]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] hover:text-white transition-colors"
                  >
                    View Case Study <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A5A5A5] hover:text-white transition-colors"
                    >
                      <Github className="h-4 w-4" /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {showAllLink && (
        <div className="mt-10 flex justify-end">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] hover:bg-[#FFDA00] hover:text-[#080808] transition-colors"
          >
            Explore Full Portfolio Archive <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function InteractiveProcessTimeline() {
  const [active, setActive] = useState(0);
  const current = PROCESS_STEPS[active];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Interactive Step List */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PROCESS_STEPS.map((step, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                "relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer",
                isCurrent
                  ? "border-[#FFDA00] bg-[#FFDA00] text-[#080808]"
                  : "border-white/10 bg-[#121212] text-white hover:border-white/30"
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs font-extrabold",
                  isCurrent ? "text-[#080808]" : "text-[#FFDA00]"
                )}
              >
                {step.number}
              </span>
              <span className="mt-2 font-display text-lg font-bold leading-tight">
                {step.title}
              </span>
              <span
                className={cn(
                  "mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider",
                  isCurrent ? "text-[#080808]/80" : "text-[#A5A5A5]"
                )}
              >
                Inspect <ChevronRight className="h-3 w-3" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Active Detail Card */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121212] p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.number}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <span className="font-mono text-5xl font-black text-[#FFDA00]">
              {current.number}
            </span>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white">
              {current.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#CCCCCC]">{current.summary}</p>
            <div className="mt-6 rounded-xl border border-white/10 bg-[#080808] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
                Key Output
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {current.deliverable}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Animated Progress Line */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#A5A5A5] mb-2">
            <span>Stage {active + 1} of {PROCESS_STEPS.length}</span>
            <span>{Math.round(((active + 1) / PROCESS_STEPS.length) * 100)}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              animate={{ width: `${((active + 1) / PROCESS_STEPS.length) * 100}%` }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              className="h-full bg-[#FFDA00]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-t border-b border-white/10">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                {item.q}
              </span>
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-[#FFDA00] bg-[#FFDA00] text-[#080808]"
                    : "border-white/20 text-white"
                )}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-[#B5B5B5]">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
