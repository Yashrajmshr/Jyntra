import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { TeamCard } from "@/components/TeamCard";
import { SectionEyebrow } from "@/components/MotionPrimitives";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the builders behind Jyntra: Yashraj Mishra, Sudhanshu Verma, and Chndraknt Verma. Only verified profile details are published.",
};

export default async function TeamPage() {
  const db = await readDb();
  const team = db.team.filter((t) => t.published).sort((a, b) => a.order - b.order);

  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Our Team" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Builders, engineers &amp; <span className="text-[#FFDA00]">problem solvers.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#CCCCCC]">
            We publish only verified qualifications, skills, and links. Profiles for Sudhanshu
            Verma and Chndraknt Verma are kept configurable and unpublished for missing fields
            inside the Jyntra Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-[#121212] p-5 text-sm text-[#CCCCCC]">
            <Info className="h-5 w-5 shrink-0 text-[#FFDA00] mt-0.5" />
            <p>
              To update team portraits, designations, bios, LinkedIn/GitHub URLs, or verified
              experience without editing code, sign in to the{" "}
              <Link href="/admin" className="font-bold text-[#FFDA00] underline">
                Admin Dashboard
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>

          <div className="pt-6 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
            >
              Work With Our Team <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
