"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";

export interface CinematicIntroOverlayRef {
  updateFrame: (frame: number) => void;
}

// Calculate motion for a sequential split narration beat (fade in -> peak -> dissolve out into haze)
function calcNarrationBeat(frame: number, start: number, peakIn: number, peakOut: number, end: number) {
  if (frame < start || frame > end) {
    return {
      opacity: "0",
      transform: "translateY(16px) scale(1.03)",
      filter: "blur(10px)",
      visibility: "hidden" as const,
    };
  }

  if (frame >= start && frame < peakIn) {
    const t = (frame - start) / Math.max(0.1, peakIn - start);
    return {
      opacity: t.toFixed(3),
      transform: `translateY(${((1 - t) * 16).toFixed(1)}px) scale(${(1.03 - t * 0.03).toFixed(3)})`,
      filter: `blur(${((1 - t) * 10).toFixed(1)}px)`,
      visibility: "visible" as const,
    };
  }

  if (frame >= peakIn && frame <= peakOut) {
    return {
      opacity: "1",
      transform: "translateY(0px) scale(1)",
      filter: "blur(0px)",
      visibility: "visible" as const,
    };
  }

  // Fade out into atmospheric haze before next beat
  const t = (frame - peakOut) / Math.max(0.1, end - peakOut);
  return {
    opacity: (1 - t).toFixed(3),
    transform: `translateY(${(-t * 18).toFixed(1)}px) scale(${(1 - t * 0.03).toFixed(3)})`,
    filter: `blur(${(t * 10).toFixed(1)}px)`,
    visibility: "visible" as const,
  };
}

// Calculate fade in for final simultaneous assembly panel
function calcFinalAssembly(frame: number, start: number, peakIn: number) {
  if (frame < start) {
    return {
      opacity: "0",
      transform: "translateY(20px) scale(0.96)",
      filter: "blur(10px)",
      visibility: "hidden" as const,
    };
  }

  if (frame >= start && frame < peakIn) {
    const t = (frame - start) / Math.max(0.1, peakIn - start);
    return {
      opacity: t.toFixed(3),
      transform: `translateY(${((1 - t) * 20).toFixed(1)}px) scale(${(0.96 + t * 0.04).toFixed(3)})`,
      filter: `blur(${((1 - t) * 10).toFixed(1)}px)`,
      visibility: "visible" as const,
    };
  }

  return {
    opacity: "1",
    transform: "translateY(0px) scale(1)",
    filter: "blur(0px)",
    visibility: "visible" as const,
  };
}

const CinematicIntroOverlay = forwardRef<CinematicIntroOverlayRef, {}>(
  (_props, ref) => {
    // Sequential Narration Beat Refs (Frames 001 to 085)
    const beat1Ref = useRef<HTMLDivElement>(null);
    const beat2Ref = useRef<HTMLDivElement>(null);
    const beat3Ref = useRef<HTMLDivElement>(null);
    const beat4Ref = useRef<HTMLDivElement>(null);
    const beat5Ref = useRef<HTMLDivElement>(null);

    // Final Simultaneous Assembly Panel Ref (Frames 086 to 109)
    const finalAssemblyRef = useRef<HTMLDivElement>(null);

    // Indicators
    const progressTextRef = useRef<HTMLSpanElement>(null);
    const progressContainerRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);

    // Direct RAF DOM animation tick (0 React re-renders during scroll!)
    useImperativeHandle(ref, () => ({
      updateFrame: (frame: number) => {
        // BEAT 01: "OKAY, LET'S DO THIS ONE MORE TIME." (Dead-Center, Frames 0 to 12)
        const b1 = calcNarrationBeat(frame, 0, 2, 7, 12);
        if (beat1Ref.current) {
          beat1Ref.current.style.opacity = b1.opacity;
          beat1Ref.current.style.transform = b1.transform;
          beat1Ref.current.style.filter = b1.filter;
          beat1Ref.current.style.visibility = b1.visibility;
        }

        // BEAT 02: "MY NAME IS RAKSHITH YB." (Right-Middle, Frames 13 to 28)
        const b2 = calcNarrationBeat(frame, 13, 16, 23, 28);
        if (beat2Ref.current) {
          beat2Ref.current.style.opacity = b2.opacity;
          beat2Ref.current.style.transform = b2.transform;
          beat2Ref.current.style.filter = b2.filter;
          beat2Ref.current.style.visibility = b2.visibility;
        }

        // BEAT 03: "I'M A FULL-STACK DEVELOPER..." (Right-Middle, Frames 29 to 45)
        const b3 = calcNarrationBeat(frame, 29, 32, 40, 45);
        if (beat3Ref.current) {
          beat3Ref.current.style.opacity = b3.opacity;
          beat3Ref.current.style.transform = b3.transform;
          beat3Ref.current.style.filter = b3.filter;
          beat3Ref.current.style.visibility = b3.visibility;
        }

        // BEAT 04: "DEFENDING CODE WITH CYBERSECURITY & AI / ML..." (Right-Middle, Frames 46 to 65)
        const b4 = calcNarrationBeat(frame, 46, 49, 60, 65);
        if (beat4Ref.current) {
          beat4Ref.current.style.opacity = b4.opacity;
          beat4Ref.current.style.transform = b4.transform;
          beat4Ref.current.style.filter = b4.filter;
          beat4Ref.current.style.visibility = b4.visibility;
        }

        // BEAT 05: "BECAUSE THE MASK IS ONLY THE BEGINNING." (Right-Middle, Frames 66 to 85)
        const b5 = calcNarrationBeat(frame, 66, 69, 80, 85);
        if (beat5Ref.current) {
          beat5Ref.current.style.opacity = b5.opacity;
          beat5Ref.current.style.transform = b5.transform;
          beat5Ref.current.style.filter = b5.filter;
          beat5Ref.current.style.visibility = b5.visibility;
        }

        // FINAL SIMULTANEOUS ASSEMBLY: ALL IDENTITY DETAILS ASSEMBLED AT LAST (Frames 86 to 108)
        const fAssembly = calcFinalAssembly(frame, 86, 92);
        if (finalAssemblyRef.current) {
          finalAssemblyRef.current.style.opacity = fAssembly.opacity;
          finalAssemblyRef.current.style.transform = fAssembly.transform;
          finalAssemblyRef.current.style.filter = fAssembly.filter;
          finalAssemblyRef.current.style.visibility = fAssembly.visibility;
        }

        // Frame Progress Counter
        const frameNum = Math.min(109, Math.max(1, Math.round(frame + 1)));
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `FRAME ${String(frameNum).padStart(3, "0")} / 109`;
        }

        if (progressContainerRef.current) {
          const progOpacity = frame >= 96 ? Math.max(0, 1 - (frame - 96) / 8) : 1;
          progressContainerRef.current.style.opacity = progOpacity.toFixed(2);
        }

        // Initial Scroll Hint
        if (scrollHintRef.current) {
          const hintOpacity = frame <= 10 ? Math.max(0, 1 - frame / 10) : 0;
          scrollHintRef.current.style.opacity = hintOpacity.toFixed(2);
        }
      },
    }));

    const scrollToProjects = (e: React.MouseEvent) => {
      e.preventDefault();
      const elem = document.getElementById("projects");
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    };

    return (
      <div className="absolute inset-0 w-full h-full pointer-events-none z-20 flex flex-col justify-between p-6 md:p-12 select-none overflow-hidden">
        
        {/* ============================================================ */}
        {/* NARRATION BEAT 01: THE OPENING HOOK (DEAD CENTER)             */}
        {/* ============================================================ */}
        <div
          ref={beat1Ref}
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 transition-transform duration-75"
          style={{ opacity: 1, visibility: "visible" }}
        >
          <div className="flex flex-col items-center space-y-3 max-w-2xl">
            <span className="font-mono text-xs md:text-sm uppercase tracking-[0.5em] text-[#ff2a2a] font-black drop-shadow-[0_2px_12px_rgba(255,255,255,1)] [text-shadow:_0_0_10px_rgba(255,255,255,1)]">
              SPIDER-MAN INTRO
            </span>
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-none drop-shadow-[0_4px_24px_rgba(255,255,255,1)] [text-shadow:_0_0_20px_rgba(255,255,255,1)]">
              &ldquo;OKAY, LET&apos;S DO THIS ONE MORE TIME.&rdquo;
            </h1>
            <div className="h-[3px] w-20 bg-gradient-to-r from-transparent via-[#ff2a2a] to-transparent mt-2 rounded-full shadow-[0_0_10px_#ff2a2a]" />
          </div>
        </div>

        {/* ============================================================ */}
        {/* NARRATION BEAT 02: THE NAME REVEAL (RIGHT-MIDDLE)            */}
        {/* ============================================================ */}
        <div
          ref={beat2Ref}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 max-w-xs md:max-w-md w-full flex flex-col items-start text-left space-y-2 transition-transform duration-75"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <span className="font-mono text-xs md:text-sm uppercase tracking-[0.4em] text-[#ff2a2a] font-black drop-shadow-[0_2px_12px_rgba(255,255,255,1)] [text-shadow:_0_0_10px_rgba(255,255,255,1)]">
            MY NAME IS
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 leading-none drop-shadow-[0_4px_24px_rgba(255,255,255,1)] [text-shadow:_0_0_20px_rgba(255,255,255,1)]">
            RAKSHITH YB.
          </h2>
        </div>

        {/* ============================================================ */}
        {/* NARRATION BEAT 03: THE CRAFT (RIGHT-MIDDLE)                  */}
        {/* ============================================================ */}
        <div
          ref={beat3Ref}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 max-w-xs md:max-w-md w-full flex flex-col items-start text-left space-y-3 transition-transform duration-75"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div className="h-[3px] w-12 bg-[#ff2a2a] rounded-full shadow-[0_0_10px_#ff2a2a]" />
          <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight drop-shadow-[0_4px_24px_rgba(255,255,255,1)] [text-shadow:_0_0_20px_rgba(255,255,255,1)]">
            &ldquo;I&apos;M A FULL-STACK DEVELOPER.&rdquo;
          </h3>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-[#ff2a2a] font-black drop-shadow-[0_2px_12px_rgba(255,255,255,1)] [text-shadow:_0_0_10px_rgba(255,255,255,1)]">
            ARCHITECTING HIGH-PERFORMANCE WEB SYSTEMS.
          </p>
        </div>

        {/* ============================================================ */}
        {/* NARRATION BEAT 04: THE SPECIALTIES (RIGHT-MIDDLE)            */}
        {/* ============================================================ */}
        <div
          ref={beat4Ref}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 max-w-xs md:max-w-md w-full flex flex-col items-start text-left space-y-3 transition-transform duration-75"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <h3 className="font-display text-2xl md:text-4xl font-black tracking-tight text-slate-950 leading-tight drop-shadow-[0_4px_24px_rgba(255,255,255,1)] [text-shadow:_0_0_20px_rgba(255,255,255,1)]">
            DEFENDING CODE WITH <span className="text-[#ff2a2a]">CYBERSECURITY</span>
          </h3>
          <p className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-slate-900 font-extrabold drop-shadow-[0_2px_10px_rgba(255,255,255,1)] [text-shadow:_0_0_8px_rgba(255,255,255,1)]">
            &amp; POWERING APPLICATIONS WITH AI / ML.
          </p>
        </div>

        {/* ============================================================ */}
        {/* NARRATION BEAT 05: THE MOTTO (RIGHT-MIDDLE)                  */}
        {/* ============================================================ */}
        <div
          ref={beat5Ref}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 max-w-xs md:max-w-md w-full flex flex-col items-start text-left space-y-3 transition-transform duration-75"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <p className="font-sans text-sm md:text-base text-slate-950 font-bold leading-relaxed drop-shadow-[0_2px_12px_rgba(255,255,255,1)]">
            &ldquo;No matter how complex the code gets... I build fast, secure and intelligent digital experiences.&rdquo;
          </p>
          <p className="font-display text-xs md:text-sm font-black tracking-tight text-slate-950 uppercase drop-shadow-[0_2px_10px_rgba(255,255,255,1)]">
            BECAUSE THE MASK IS ONLY <span className="text-[#ff2a2a]">THE BEGINNING.</span>
          </p>
        </div>

        {/* ============================================================ */}
        {/* FINAL CLIMAX: ALL ELEMENTS ASSEMBLED SIMULTANEOUSLY (086–109) */}
        {/* Pure typography composed in negative space — NO cards/panels */}
        {/* ============================================================ */}
        <div
          ref={finalAssemblyRef}
          className="absolute right-8 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 max-w-xs md:max-w-md w-full flex flex-col items-start text-left space-y-5 z-30 transition-transform duration-75"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          {/* Line 1: Character Name */}
          <div className="flex flex-col space-y-2">
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-none drop-shadow-[0_4px_24px_rgba(255,255,255,1)] [text-shadow:_0_0_20px_rgba(255,255,255,1)]">
              RAKSHITH YB
            </h1>
            <div className="h-[3px] w-14 bg-[#ff2a2a] rounded-full shadow-[0_0_10px_#ff2a2a]" />
          </div>

          {/* Line 2: Role */}
          <div className="flex flex-col space-y-1">
            <p className="font-mono text-xs md:text-sm uppercase tracking-[0.35em] text-[#ff2a2a] font-black drop-shadow-[0_2px_12px_rgba(255,255,255,1)] [text-shadow:_0_0_10px_rgba(255,255,255,1)]">
              FULL-STACK DEVELOPER
            </p>
          </div>

          {/* Line 3: Domains */}
          <div className="flex flex-col space-y-1">
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.25em] text-slate-900 font-extrabold drop-shadow-[0_2px_10px_rgba(255,255,255,1)] [text-shadow:_0_0_8px_rgba(255,255,255,1)]">
              CYBERSECURITY • AI / ML
            </p>
          </div>

          {/* Line 4: Statement & Badges */}
          <div className="flex flex-col space-y-3">
            <p className="font-sans text-xs md:text-sm text-slate-950 leading-relaxed font-bold max-w-sm drop-shadow-[0_2px_12px_rgba(255,255,255,1)]">
              &ldquo;I build fast, secure and intelligent digital experiences.&rdquo;
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest bg-white/90 text-slate-950 font-black rounded-md border border-slate-200/90 shadow-md backdrop-blur-md">
                FULL-STACK
              </span>
              <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest bg-white/90 text-slate-950 font-black rounded-md border border-slate-200/90 shadow-md backdrop-blur-md">
                CYBERSECURITY
              </span>
              <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest bg-white/90 text-slate-950 font-black rounded-md border border-slate-200/90 shadow-md backdrop-blur-md">
                AI / ML
              </span>
            </div>
          </div>

          {/* Line 5: Accent Mask Reveal Statement */}
          <div className="pt-1">
            <p className="font-display text-xs md:text-sm font-black tracking-tight text-slate-950 uppercase drop-shadow-[0_2px_10px_rgba(255,255,255,1)]">
              THE MASK IS ONLY <span className="text-[#ff2a2a]">THE BEGINNING.</span>
            </p>
          </div>

          {/* Line 6: Interactive Primary CTA */}
          <div className="pt-2 pointer-events-auto">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-3 px-6 py-3 bg-slate-950 text-white hover:bg-[#ff2a2a] font-mono text-xs md:text-sm font-black uppercase tracking-[0.2em] rounded-md transition-all duration-300 shadow-xl border border-white/40 cursor-pointer"
            >
              <span>EXPLORE MY WORK</span>
              <span className="group-hover:translate-x-1.5 transition-transform duration-300 text-red-400 group-hover:text-white">
                &rarr;
              </span>
            </a>
          </div>

        </div>

        {/* Technical Frame Progress Indicator */}
        <div
          ref={progressContainerRef}
          className="absolute bottom-6 right-8 md:bottom-8 md:right-16 flex items-center gap-2 pointer-events-none transition-opacity duration-300"
        >
          <span
            ref={progressTextRef}
            className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-950 font-black drop-shadow-[0_2px_8px_rgba(255,255,255,1)]"
          >
            FRAME 001 / 109
          </span>
        </div>

        {/* Initial Scroll Prompt */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-300"
        >
          <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-[#ff2a2a] to-transparent animate-pulse shadow-[0_0_8px_#ff2a2a]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-950 font-black drop-shadow-[0_2px_8px_rgba(255,255,255,1)]">
            SCROLL &darr;
          </span>
        </div>

      </div>
    );
  }
);

CinematicIntroOverlay.displayName = "CinematicIntroOverlay";

export default CinematicIntroOverlay;
