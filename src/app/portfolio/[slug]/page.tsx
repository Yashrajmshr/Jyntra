import { portfolioCover, hasIllustrativeCover } from "@/lib/portfolio-media";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Github,
  ExternalLink,
  Layers,
  GitBranch,
} from "lucide-react";
import { readDb } from "@/lib/store";
import { siteConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const project = db.projects.find((p) => p.slug === slug && p.published);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `${siteConfig.url}/portfolio/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const published = db.projects.filter((p) => p.published).sort((a, b) => a.order - b.order);
  const project = published.find((p) => p.slug === slug);

  if (!project) notFound();

  const related = published.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-16 lg:py-24 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#A5A5A5]">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/portfolio" className="hover:text-white">Portfolio</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#FFDA00] font-semibold">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FFDA00] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#080808]">
                  {project.category}
                </span>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {project.status}
                </span>
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#A5A5A5]">
                {project.attribution}
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-6xl font-bold leading-[0.95] text-white">
                {project.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#CCCCCC]">
                {project.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
                  >
                    <Github className="h-4 w-4" /> View GitHub Repository
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#FFDA00] hover:text-[#FFDA00]"
                  >
                    <ExternalLink className="h-4 w-4" /> Verified Live Demo
                  </a>
                )}
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#CCCCCC] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" /> All Projects
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#121212]">
                <img
                  src={portfolioCover(project.coverImage)}
                  alt={hasIllustrativeCover(project.coverImage) ? `Illustrative scene for ${project.title}` : project.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                {hasIllustrativeCover(project.coverImage) && (
                  <p className="px-4 py-3 text-xs text-[#A5A5A5]">AI-generated illustrative cover, not an actual client photo or product screenshot.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#121212] p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                01 / Problem Statement
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#CCCCCC]">{project.problem}</p>
            </div>
            <div className="rounded-3xl border border-[#FFDA00]/40 bg-[#121212] p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
                02 / Proposed Solution
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#EEEEEE]">{project.solution}</p>
            </div>
          </div>

          {/* Features & Tech Stack */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121212] p-8">
              <h2 className="font-display text-2xl font-bold text-white">Key Features</h2>
              <ul className="mt-5 space-y-3">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm sm:text-base text-[#CCCCCC]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FFDA00] mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#121212] p-8">
              <h2 className="font-display text-2xl font-bold text-white">Technology Stack</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/15 bg-[#080808] px-4 py-2 text-sm font-bold text-[#FFDA00]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-xs leading-relaxed text-[#A5A5A5]">
                Attribution notice: Credited as <strong className="text-white">{project.attribution}</strong>.
                Live demo links are displayed only when verified.
              </p>
            </div>
          </div>

          {hasIllustrativeCover(project.coverImage) && (
            <figure className="overflow-hidden rounded-3xl border border-white/10 bg-[#121212]">
              <img src={project.coverImage} alt={`Original project artwork for ${project.title}`} loading="lazy" decoding="async" className="max-h-[560px] w-full object-contain" />
              <figcaption className="px-6 py-4 text-sm text-[#A5A5A5]">Original project illustration</figcaption>
            </figure>
          )}

          {/* System Architecture Diagram */}
          <div className="rounded-3xl border border-white/10 bg-[#121212] p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
              <Layers className="h-4 w-4" /> System Architecture Diagram
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B5B5B5]">
              {project.architectureNote}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {(project.architectureNodes || []).map((node, idx) => (
                <div
                  key={node.layer}
                  className="relative rounded-2xl border border-white/15 bg-[#080808] p-5"
                >
                  <p className="font-mono text-xs font-bold text-[#FFDA00]">
                    LAYER 0{idx + 1} • {node.layer.toUpperCase()}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {node.items.map((it) => (
                      <li
                        key={it}
                        className="rounded-lg border border-white/10 bg-[#141414] px-3 py-2 text-xs font-semibold text-white"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Project Workflow Diagram */}
          <div className="rounded-3xl border border-white/10 bg-[#121212] p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
              <GitBranch className="h-4 w-4" /> Project Workflow
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {project.workflowSteps.map((step, idx) => (
                <div
                  key={step}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#080808] p-4"
                >
                  <span className="font-mono text-lg font-black text-[#FFDA00]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[#DDDDDD]">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Projects */}
          <div className="pt-8">
            <h2 className="font-display text-3xl font-bold text-white">Related Projects</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/60 transition-colors"
                >
                  <img
                    src={portfolioCover(item.coverImage)}
                    loading="lazy"
                    decoding="async"
                    alt={hasIllustrativeCover(item.coverImage) ? `Illustrative scene for ${item.title}` : item.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FFDA00]">
                      {item.category}{hasIllustrativeCover(item.coverImage) && " · Illustrative cover"}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white group-hover:text-[#FFDA00]">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#A5A5A5] group-hover:text-white">
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
