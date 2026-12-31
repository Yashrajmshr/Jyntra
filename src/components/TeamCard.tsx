import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/types";

export function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/60 transition-colors">
      {/* Editorial Monogram / Photo Slot */}
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0A0A0A] editorial-grid">
        {member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#FFDA00] bg-[#171717] font-display text-4xl font-extrabold text-[#FFDA00] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
              {initials}
            </div>
            {!member.verified && (
              <span className="mt-4 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A5A5A5]">
                Verified details pending
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">{member.name}</h3>
            {member.designation && (
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FFDA00]">
                {member.designation}
              </p>
            )}
          </div>
          {member.verified && (
            <span className="shrink-0 rounded-full bg-[#FFDA00]/15 border border-[#FFDA00]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FFDA00]">
              Verified
            </span>
          )}
        </div>

        {member.bio ? (
          <p className="mt-4 text-sm leading-relaxed text-[#B5B5B5]">{member.bio}</p>
        ) : (
          <p className="mt-4 text-sm italic text-[#777]">
            Verified biography, role, experience, and links can be published via the Jyntra Admin Dashboard.
          </p>
        )}

        {member.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-[#DDDDDD]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {member.stack.length > 0 && (
          <p className="mt-4 text-xs text-[#A5A5A5]">
            <strong className="text-white/90">Stack:</strong> {member.stack.join(" • ")}
          </p>
        )}

        <div className="mt-auto pt-5 flex flex-wrap items-center gap-3 border-t border-white/10">
          {member.githubUrl && (
            <a
              href={member.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
          {member.linkedinUrl && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" /> Email
            </a>
          )}
          {member.portfolioUrl && (
            <Link
              href={member.portfolioUrl}
              className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#FFDA00] hover:text-white transition-colors"
            >
              Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
