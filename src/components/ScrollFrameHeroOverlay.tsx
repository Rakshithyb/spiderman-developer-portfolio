"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";

export interface ScrollFrameHeroOverlayRef {
  updateProgress: (progress: number, frame: number) => void;
}

// Single Copy Configuration Object
export const HERO_OVERLAY_CONTENT = {
  welcome: {
    title: "WELCOME",
    subtitle: "TO MY PORTFOLIO",
  },
  section1: {
    eyebrow: "MY NAME IS",
    headline: "RAKSHITH YB",
  },
  section2: {
    eyebrow: "ROLE & DISCIPLINE",
    headlineLine1: "FULL-STACK DEVELOPER",
  },
  section3: {
    eyebrow: "SPECIALIZATIONS",
    headline: "CYBERSECURITY • AI / ML",
  },
  section4: {
    eyebrow: "STATEMENT",
    headline: "I BUILD FAST, SECURE & INTELLIGENT DIGITAL EXPERIENCES.",
    ctaPrimary: { text: "View Projects", href: "#projects" },
    ctaSecondary: { text: "Contact Me", href: "#contact" },
  },
};

// Sub-range linear interpolation helper
function interpolateRange(
  progress: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
) {
  if (progress < inStart || progress > outEnd) {
    return { opacity: 0, translateY: 20, visibility: "hidden" as const };
  }

  if (progress >= inStart && progress < inEnd) {
    const t = (progress - inStart) / Math.max(0.001, inEnd - inStart);
    return {
      opacity: t,
      translateY: (1 - t) * 20,
      visibility: "visible" as const,
    };
  }

  if (progress >= inEnd && progress <= outStart) {
    return { opacity: 1, translateY: 0, visibility: "visible" as const };
  }

  // Fade out range
  const t = (progress - outStart) / Math.max(0.001, outEnd - outStart);
  return {
    opacity: 1 - t,
    translateY: -t * 20,
    visibility: "visible" as const,
  };
}

export const ScrollFrameHeroOverlay = forwardRef<ScrollFrameHeroOverlayRef, {}>(
  (_props, ref) => {
    const heroProgressBarRef = useRef<HTMLDivElement>(null);
    const progressTextRef = useRef<HTMLSpanElement>(null);

    const welcomeRef = useRef<HTMLDivElement>(null);
    const section1Ref = useRef<HTMLDivElement>(null);
    const section2Ref = useRef<HTMLDivElement>(null);
    const section3Ref = useRef<HTMLDivElement>(null);
    const section4Ref = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      updateProgress: (progress: number, frame: number) => {
        // Hero Progress Bar (0 to 100%)
        if (heroProgressBarRef.current) {
          heroProgressBarRef.current.style.width = `${(progress * 100).toFixed(1)}%`;
        }

        // Live Frame Counter (FRAME 023 / 109)
        if (progressTextRef.current) {
          const displayFrame = Math.min(109, Math.max(1, Math.round(frame + 1)));
          progressTextRef.current.textContent = `FRAME ${String(displayFrame).padStart(3, "0")} / 109`;
        }

        // 0. Welcome Text (Frames 0-20: progress 0.00 - 0.18) - Centered Dead-Center
        const w = interpolateRange(progress, 0.0, 0.03, 0.14, 0.18);
        if (welcomeRef.current) {
          welcomeRef.current.style.opacity = w.opacity.toFixed(3);
          welcomeRef.current.style.transform = `translate(-50%, -50%) translateY(${w.translateY.toFixed(1)}px)`;
          welcomeRef.current.style.visibility = w.visibility;
        }

        // 1. Name: RAKSHITH YB (Frames 20-40: progress 0.18 - 0.37)
        const s1 = interpolateRange(progress, 0.18, 0.22, 0.32, 0.37);
        if (section1Ref.current) {
          section1Ref.current.style.opacity = s1.opacity.toFixed(3);
          section1Ref.current.style.transform = `translateY(${s1.translateY.toFixed(1)}px)`;
          section1Ref.current.style.visibility = s1.visibility;
        }

        // 2. Role: FULL-STACK DEVELOPER (Frames 40-60: progress 0.37 - 0.55)
        const s2 = interpolateRange(progress, 0.37, 0.41, 0.50, 0.55);
        if (section2Ref.current) {
          section2Ref.current.style.opacity = s2.opacity.toFixed(3);
          section2Ref.current.style.transform = `translateY(${s2.translateY.toFixed(1)}px)`;
          section2Ref.current.style.visibility = s2.visibility;
        }

        // 3. Disciplines: CYBERSECURITY • AI / ML (Frames 60-80: progress 0.55 - 0.73)
        const s3 = interpolateRange(progress, 0.55, 0.59, 0.68, 0.73);
        if (section3Ref.current) {
          section3Ref.current.style.opacity = s3.opacity.toFixed(3);
          section3Ref.current.style.transform = `translateY(${s3.translateY.toFixed(1)}px)`;
          section3Ref.current.style.visibility = s3.visibility;
        }

        // 4. Statement: "I BUILD FAST, SECURE & INTELLIGENT DIGITAL EXPERIENCES." (Frames 80-100: progress 0.73 - 0.91)
        const s4 = interpolateRange(progress, 0.73, 0.77, 0.86, 0.91);
        if (section4Ref.current) {
          section4Ref.current.style.opacity = s4.opacity.toFixed(3);
          section4Ref.current.style.transform = `translateY(${s4.translateY.toFixed(1)}px)`;
          section4Ref.current.style.visibility = s4.visibility;
        }
      },
    }));

    return (
      <div className="absolute inset-0 w-full h-full pointer-events-none z-20 flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden">

        {/* Top Hero Progress Track */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-neutral-900/50 z-40">
          <div
            ref={heroProgressBarRef}
            className="h-full bg-[#FF3B30] transition-all duration-75 shadow-[0_0_10px_#FF3B30]"
            style={{ width: "0%" }}
          />
        </div>

        {/* 0. WELCOME TO MY PORTFOLIO (Centered Dead-Center) */}
        <div
          ref={welcomeRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center justify-center space-y-2 w-full max-w-4xl px-4"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.3em] font-bold text-[#FF3B30] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            {HERO_OVERLAY_CONTENT.welcome.subtitle}
          </span>
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-black tracking-tight text-white leading-none drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]">
            {HERO_OVERLAY_CONTENT.welcome.title}
          </h1>
        </div>

        {/* 1. RAKSHITH YB (Right-Middle) */}
        <div
          ref={section1Ref}
          className="absolute right-16 md:right-28 lg:right-40 top-1/2 -translate-y-1/2 max-w-sm md:max-w-lg lg:max-w-xl w-full flex flex-col items-start text-left space-y-2"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] font-bold text-[#FF3B30] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {HERO_OVERLAY_CONTENT.section1.eyebrow}
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {HERO_OVERLAY_CONTENT.section1.headline}
          </h2>
        </div>

        {/* 2. FULL-STACK DEVELOPER (Right-Middle) */}
        <div
          ref={section2Ref}
          className="absolute right-16 md:right-28 lg:right-40 top-1/2 -translate-y-1/2 max-w-sm md:max-w-lg lg:max-w-xl w-full flex flex-col items-start text-left space-y-2"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] font-bold text-[#FF3B30] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {HERO_OVERLAY_CONTENT.section2.eyebrow}
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {HERO_OVERLAY_CONTENT.section2.headlineLine1}
          </h2>
        </div>

        {/* 3. CYBERSECURITY • AI / ML (Right-Middle) */}
        <div
          ref={section3Ref}
          className="absolute right-16 md:right-28 lg:right-40 top-1/2 -translate-y-1/2 max-w-sm md:max-w-lg lg:max-w-xl w-full flex flex-col items-start text-left space-y-2"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] font-bold text-[#FF3B30] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {HERO_OVERLAY_CONTENT.section3.eyebrow}
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            {HERO_OVERLAY_CONTENT.section3.headline}
          </h2>
        </div>

        {/* 4. STATEMENT (Right-Middle) */}
        <div
          ref={section4Ref}
          className="absolute right-16 md:right-28 lg:right-40 top-1/2 -translate-y-1/2 max-w-sm md:max-w-lg lg:max-w-xl w-full flex flex-col items-start text-left space-y-4"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] font-bold text-[#FF3B30] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {HERO_OVERLAY_CONTENT.section4.eyebrow}
          </span>
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            &ldquo;{HERO_OVERLAY_CONTENT.section4.headline}&rdquo;
          </h2>
        </div>

      </div>
    );
  }
);

ScrollFrameHeroOverlay.displayName = "ScrollFrameHeroOverlay";

export default ScrollFrameHeroOverlay;
