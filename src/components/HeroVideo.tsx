"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video) return;

    const updatePlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      void video.play().catch(() => {
        // The poster remains visible if the browser blocks autoplay.
      });
    };

    updatePlayback();
    motionPreference.addEventListener("change", updatePlayback);

    return () => {
      motionPreference.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero-video absolute inset-0 h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="none"
      poster="/images/hero-poster.jpg"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src="/videos/hero-banner.mp4" type="video/mp4" />
    </video>
  );
}
