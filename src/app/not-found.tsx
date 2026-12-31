import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#080808] px-4 text-center editorial-grid">
      <p className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-[#FFDA00]">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-6xl sm:text-8xl font-bold tracking-tight text-white">
        Lost in <span className="text-[#FFDA00]">motion.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm sm:text-base text-[#A5A5A5]">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Head back to explore
        Jyntra&apos;s services and portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808]"
        >
          Back to Home <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#FFDA00]"
        >
          Explore Services
        </Link>
      </div>
    </section>
  );
}
