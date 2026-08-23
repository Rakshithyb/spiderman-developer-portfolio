"use client";

import React, { useEffect, useRef, useState } from "react";

export function HowIBuildSection() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    }
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      }
    };
  }, []);

  // Interactive Scroll Entrance Parallax Engine
  useEffect(() => {
    if (isReducedMotion) return;

    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const section = sectionRef.current;
        if (!section || !containerRef.current) return;

        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const totalDist = rect.height + windowHeight;
        const currentDist = windowHeight - rect.top;
        const progress = Math.min(1, Math.max(0, currentDist / totalDist));
        const t = Math.min(1, Math.max(0, (progress - 0.1) / 0.25));

        containerRef.current.style.opacity = t.toFixed(3);
        containerRef.current.style.transform = `translateY(${((1 - t) * 25).toFixed(1)}px)`;
        containerRef.current.style.filter = `blur(${((1 - t) * 6).toFixed(1)}px)`;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full min-h-screen bg-transparent text-[#F5F5F5] py-24 md:py-32 px-6 md:px-16 overflow-hidden flex flex-col justify-between select-none"
    >
      <div
        ref={containerRef}
        className="relative z-10 max-w-7xl w-full mx-auto flex flex-col space-y-16 transition-all duration-75"
        style={
          isReducedMotion
            ? { opacity: 1, filter: "none", transform: "none" }
            : { opacity: 0, filter: "blur(6px)", transform: "translateY(25px)" }
        }
      >

        {/* Section Header: 02 / HOW I BUILD */}
        <div className="flex flex-col space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF3B30] font-black">
              02 // HOW I BUILD
            </span>
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#FF3B30] to-transparent" />
          </div>

          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_30px_rgba(56,189,248,0.35)]">
            HOW I BUILD.
          </h2>

          <p className="font-sans text-base md:text-lg text-gray-200 leading-relaxed font-normal pt-2">
            From interface to infrastructure, I design and build complete digital experiences.
          </p>
        </div>

        {/* Technical Capability Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* PRIMARY FOCUS — FULL-STACK DEVELOPMENT */}
          <div className="lg:col-span-8 w-full flex flex-col space-y-6 bg-[#071938]/85 border border-sky-400/25 rounded-2xl p-8 md:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden group hover:border-[#FF3B30]/50 transition-all duration-500">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF3B30] via-sky-400 to-transparent" />

            <div className="flex items-center justify-between border-b border-sky-400/25 pb-6">
              <div className="flex flex-col space-y-1">
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF3B30] font-bold">
                  PRIMARY FOCUS // 70%
                </span>
                <h3 className="font-display text-2xl md:text-4xl font-black text-white tracking-tight">
                  FULL-STACK DEVELOPMENT
                </h3>
              </div>
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-widest text-sky-300 font-bold border border-sky-400/35 px-3 py-1 rounded-full bg-[#041026]">
                CORE ARCHITECTURE
              </span>
            </div>

            {/* 4 Core Full-Stack Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">

              {/* Pillar 1: FRONTEND */}
              <div className="flex flex-col space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B30] font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                  FRONTEND
                </span>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Tailwind CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-sky-100 bg-[#041026] border border-sky-400/35 px-3.5 py-1.5 rounded-md font-semibold hover:border-sky-300 hover:text-[#FF3B30] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pillar 2: BACKEND */}
              <div className="flex flex-col space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B30] font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                  BACKEND
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Flask", "Node.js", "REST APIs"].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-sky-100 bg-[#041026] border border-sky-400/35 px-3.5 py-1.5 rounded-md font-semibold hover:border-sky-300 hover:text-[#FF3B30] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pillar 3: DATABASE */}
              <div className="flex flex-col space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B30] font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                  DATABASE
                </span>
                <div className="flex flex-wrap gap-2">
                  {["MongoDB", "SQLite", "SQL", "Data Models"].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-sky-100 bg-[#041026] border border-sky-400/35 px-3.5 py-1.5 rounded-md font-semibold hover:border-sky-300 hover:text-[#FF3B30] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pillar 4: ENGINEERING */}
              <div className="flex flex-col space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF3B30] font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                  ENGINEERING
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Git", "GitHub", "Docker", "Linux"].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-sky-100 bg-[#041026] border border-sky-400/35 px-3.5 py-1.5 rounded-md font-semibold hover:border-sky-300 hover:text-[#FF3B30] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* SECONDARY FOCUS — SUPPORTING AREAS */}
          <div className="lg:col-span-4 w-full flex flex-col space-y-6">

            {/* Supporting Box 1: AI / ML */}
            <div className="w-full bg-[#071938]/85 border border-sky-400/25 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col space-y-3 hover:border-sky-300/60 transition-all duration-500">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/80 font-bold">
                SUPPORTING CAPABILITY // 15%
              </span>
              <h4 className="font-display text-xl font-bold text-white tracking-tight">
                AI / MACHINE LEARNING
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {["scikit-learn", "SHAP", "NumPy & Pandas"].map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs text-sky-200 bg-[#041026] border border-sky-400/35 px-3 py-1 rounded-md font-medium hover:text-[#FF3B30] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Supporting Box 2: CYBERSECURITY */}
            <div className="w-full bg-[#071938]/85 border border-sky-400/25 rounded-2xl p-6 backdrop-blur-xl shadow-lg flex flex-col space-y-3 hover:border-sky-300/60 transition-all duration-500">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/80 font-bold">
                SUPPORTING CAPABILITY // 15%
              </span>
              <h4 className="font-display text-xl font-bold text-white tracking-tight">
                CYBERSECURITY
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                {["OWASP Top 10", "Cryptography", "Cisco Security"].map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs text-sky-200 bg-[#041026] border border-sky-400/35 px-3 py-1 rounded-md font-medium hover:text-[#FF3B30] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowIBuildSection;
