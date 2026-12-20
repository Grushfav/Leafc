"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { INQUIRY_HREF, INQUIRY_LABEL, inquiryLabel } from "@/lib/nav";
import { cn } from "@/lib/utils";

export const DEFAULT_HERO_VIDEO_WEBM = "/Lady_justice_Video.webm";
export const DEFAULT_HERO_VIDEO_MP4 = "/Lady_justice_Video.mp4";
const POSTER_SRC = "/hero-poster.jpg";
const HERO_MEDIA_CLASS =
  "object-cover object-[64%_center] sm:object-[center_right]";
const PLAYBACK_RATE = 1.2;
const INTRO_FALLBACK_MS = 16000;

export type HomeHeroContent = {
  label?: string;
  heading?: string;
  paragraph?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  videoSrc?: string;
  videoSrcMp4?: string;
};

const DEFAULT_CONTENT = {
  label: "Integrity & Excellence",
  heading: "Specialist Investigations, Compliance and Professional Training",
  paragraph:
    "LEAF‑C provides multidisciplinary investigative, compliance, and training services, combining institutional rigor with deep expertise to support governments, enterprises, and justice partners worldwide.",
  primaryCta: { label: INQUIRY_LABEL, href: INQUIRY_HREF },
  secondaryCta: { label: "Our courses", href: "/training" },
} as const;

export function HomeHero({
  label = DEFAULT_CONTENT.label,
  heading = DEFAULT_CONTENT.heading,
  paragraph = DEFAULT_CONTENT.paragraph,
  primaryCta = DEFAULT_CONTENT.primaryCta,
  secondaryCta = DEFAULT_CONTENT.secondaryCta,
  videoSrc = DEFAULT_HERO_VIDEO_WEBM,
  videoSrcMp4 = DEFAULT_HERO_VIDEO_MP4,
}: HomeHeroContent = {}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frozenRef = useRef(false);
  const safetyTimeoutRef = useRef<number>(0);
  /** Video only on sm+ and when motion is allowed; mobile uses the poster photo. */
  const [playVideo, setPlayVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const showVideoFrame = useCallback(() => {
    setVideoReady(true);
  }, []);

  const freezeLastFrame = useCallback(() => {
    if (frozenRef.current) return;
    frozenRef.current = true;
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    setVideoReady(true);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 640px)");
    const sync = () => {
      const enabled = desktop.matches && !motion.matches;
      setPlayVideo(enabled);
      if (!enabled) {
        frozenRef.current = true;
        setVideoReady(false);
      } else {
        frozenRef.current = false;
      }
    };
    sync();
    motion.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
      window.clearTimeout(safetyTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!playVideo) return;
    const timeout = window.setTimeout(freezeLastFrame, INTRO_FALLBACK_MS);
    return () => window.clearTimeout(timeout);
  }, [playVideo, freezeLastFrame]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playVideo) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.playbackRate = PLAYBACK_RATE;

    const showIfPlaying = () => {
      if (!video.paused && !video.ended) {
        setVideoReady(true);
      }
    };

    const tryPlay = () => {
      if (frozenRef.current || document.visibilityState === "hidden") return;
      video.muted = true;
      video.playbackRate = PLAYBACK_RATE;
      void video.play().then(showIfPlaying).catch(() => {
        /* poster stays visible if autoplay is blocked */
      });
    };

    const restoreAfterReturn = () => {
      if (document.visibilityState !== "visible") return;
      if (frozenRef.current || video.ended) {
        const duration = video.duration;
        if (Number.isFinite(duration) && duration > 0) {
          try {
            video.currentTime = Math.max(0, duration - 0.05);
          } catch {
            /* ignore seek errors after a decoder reset */
          }
        }
        setVideoReady(true);
        return;
      }
      tryPlay();
    };

    if (video.ended) {
      freezeLastFrame();
      return;
    }

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      tryPlay();
    }

    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("playing", showIfPlaying);
    document.addEventListener("visibilitychange", restoreAfterReturn);
    window.addEventListener("pageshow", restoreAfterReturn);
    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("playing", showIfPlaying);
      document.removeEventListener("visibilitychange", restoreAfterReturn);
      window.removeEventListener("pageshow", restoreAfterReturn);
    };
  }, [playVideo, freezeLastFrame]);

  const primary = primaryCta
    ? { ...primaryCta, label: inquiryLabel(primaryCta.label) }
    : null;
  const secondary =
    secondaryCta &&
    (secondaryCta.href === "/experts" ||
      secondaryCta.label.trim().toLowerCase() === "our experts")
      ? { label: "Our courses", href: "/training" }
      : secondaryCta;

  return (
    <section className="relative min-h-[442px] overflow-hidden bg-charcoal sm:min-h-[520px]">
      <Image
        src={POSTER_SRC}
        alt=""
        fill
        priority
        className={HERO_MEDIA_CLASS}
        sizes="100vw"
      />
      {playVideo ? (
        <video
          ref={videoRef}
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full",
            HERO_MEDIA_CLASS,
            videoReady ? "opacity-100" : "opacity-0",
          )}
          poster={POSTER_SRC}
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-hidden
          onEnded={freezeLastFrame}
          onError={() => {
            if (document.visibilityState !== "visible") return;
            freezeLastFrame();
          }}
          onPlaying={showVideoFrame}
          onPlay={(event) => {
            const video = event.currentTarget;
            video.muted = true;
            video.playbackRate = PLAYBACK_RATE;
            showVideoFrame();
          }}
          onLoadedData={(event) => {
            event.currentTarget.muted = true;
            event.currentTarget.playbackRate = PLAYBACK_RATE;
          }}
          onLoadedMetadata={(event) => {
            const duration = event.currentTarget.duration;
            if (!Number.isFinite(duration) || duration <= 0) return;
            window.clearTimeout(safetyTimeoutRef.current);
            safetyTimeoutRef.current = window.setTimeout(
              freezeLastFrame,
              Math.ceil((duration / PLAYBACK_RATE + 0.4) * 1000),
            );
          }}
        >
          <source src={videoSrc} type="video/webm" />
          <source src={videoSrcMp4} type="video/mp4" />
        </video>
      ) : null}

      <div className="content-shell relative pt-[5.1rem] pb-[4.25rem] sm:pt-[6.8rem] sm:pb-[5.1rem]">
        <div className="hero-card max-w-2xl lg:max-w-xl">
          {label ? (
            <Badge variant="accent" className="hero-integrity-badge hero-card-fade mb-5">
              {label}
            </Badge>
          ) : null}
          <h1
            className="hero-card-fade hero-card-fade-delay-1 type-h2 lg:text-[3.5rem] lg:leading-[1.05]"
            style={{ color: "var(--warm-white)" }}
          >
            {heading}
          </h1>
          {paragraph ? (
            <p
              className="hero-card-fade hero-card-fade-delay-2 mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "rgba(255,255,255,0.88)" }}
            >
              {paragraph}
            </p>
          ) : null}
          <div className="hero-card-fade hero-card-fade-delay-3 mt-8 flex flex-wrap items-center gap-3">
            {primary ? (
              <Button href={primary.href} variant="accent" size="lg">
                {primary.label}
              </Button>
            ) : null}
            {secondary ? (
              <Button
                href={secondary.href}
                variant="outline"
                size="lg"
                className="border-white/70 hover:brightness-95"
                style={{
                  color: "var(--brand-navy-light)",
                  backgroundColor: "var(--warm-white)",
                }}
              >
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
