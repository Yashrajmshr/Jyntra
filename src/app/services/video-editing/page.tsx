import type { Metadata } from "next";
import { CheckCircle2, Film } from "lucide-react";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { VideoBeforeAfterSlider } from "@/components/services/InteractiveServiceWidgets";
import { VIDEO_EDITING_SERVICES } from "@/data/services-detail";

export const metadata: Metadata = {
  title: "Video Editing & Motion Graphics",
  description:
    "Cinematic video editing, Instagram Reels, YouTube Shorts, long-form YouTube editing, product ads, corporate films, motion graphics, color grading, sound design, VFX, 2D/3D animation, and AI-assisted production.",
};

export default function VideoEditingPage() {
  return (
    <ServicePageShell
      eyebrow="Creative • Motion & Post"
      title="Video"
      highlight="Editing."
      description="High-retention editing built for modern attention spans—from kinetic Instagram Reels and YouTube Shorts to crisp product ads, motion graphics, sound design, VFX, and color grading."
      image="/images/srv-video.webp"
      route="/services/video-editing"
      serviceNameForForm="Video Editing & Motion Graphics"
    >
      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-14">
          <VideoBeforeAfterSlider />

          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFDA00]">
              <Film className="h-4 w-4" /> Editing &amp; Post-Production Scope
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Everything From Raw Footage to Final Master
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {VIDEO_EDITING_SERVICES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121212] px-5 py-4 text-sm font-medium text-[#EEEEEE]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FFDA00]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ServicePageShell>
  );
}
