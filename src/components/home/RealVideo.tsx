"use client";

import { useEffect, useRef, useState } from "react";
import type { ReelVariant } from "@/components/home/MotionReelCanvas";

const FOOTAGE: Record<ReelVariant, { file: string; poster: string; title: string; duration: string }> = {
  tunnel: { file: "/videos/web.mp4", poster: "/images/reel-web.webp", title: "Software development stock footage", duration: "00:10" },
  neural: { file: "/videos/ai.mp4", poster: "/images/reel-ai.webp", title: "Data analysis stock footage", duration: "00:06" },
  bars: { file: "/videos/growth.mp4", poster: "/images/reel-growth.webp", title: "Business analytics stock footage", duration: "00:09" },
  orbit: { file: "/videos/cinema.mp4", poster: "/images/reel-cinema.webp", title: "Film production stock footage", duration: "00:12" },
};

export const footageDuration = (variant: ReelVariant) => FOOTAGE[variant].duration;

/** Local, silent footage. Offscreen previews and reduced-motion users get static posters. */
export function RealVideo({
  variant,
  poster,
  paused = false,
  userInitiated = false,
  loop = true,
  onEnded,
  className = "",
}: {
  variant: ReelVariant;
  poster?: string;
  paused?: boolean;
  userInitiated?: boolean;
  loop?: boolean;
  onEnded?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const media = FOOTAGE[variant];
  const preview = poster || media.poster;
  const shouldPlay = visible && !paused && (userInitiated || !reduceMotion);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(motionPreference.matches);
    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", updatePreference);
      video.pause();
    };
  }, []);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [variant]);

  useEffect(() => {
    if (shouldPlay) setLoaded(true);
  }, [shouldPlay]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (loaded && shouldPlay && !failed) {
      void video.play().catch(() => {
        // Browsers that block autoplay retain the poster; explicit playback remains available in the theater.
      });
    } else {
      video.pause();
    }
  }, [shouldPlay, loaded, variant, failed]);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-black ${className}`}>
      <img src={preview} alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
      <video
        ref={ref}
        src={loaded && !failed ? media.file : undefined}
        poster={preview}
        muted
        playsInline
        loop={loop}
        preload="none"
        aria-label={media.title}
        aria-hidden={!userInitiated}
        onEnded={onEnded}
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full object-cover ${failed ? "opacity-0" : ""}`}
      />
    </div>
  );
}
