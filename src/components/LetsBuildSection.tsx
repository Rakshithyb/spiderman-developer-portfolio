"use client";

import React from "react";

export function LetsBuildSection() {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const elem = document.getElementById("contact");
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full bg-transparent text-[#F5F5F5] py-24 px-6 md:px-16 overflow-hidden select-none">
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        <div className="flex flex-col space-y-3 max-w-2xl text-left">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF3B30] font-black">
              03 // LET&apos;S BUILD SOMETHING
            </span>
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#FF3B30] to-transparent" />
          </div>

          <h3 className="font-display text-3xl md:text-5xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_24px_rgba(56,189,248,0.35)]">
            HAVE A PROJECT IN MIND?
          </h3>

          <p className="font-sans text-sm md:text-base text-sky-100 font-normal leading-relaxed">
            Available for high-impact full-stack engineering, secure application architecture, and AI/ML system development.
          </p>
        </div>

        <a
          href="#contact"
          onClick={scrollToContact}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-[#FF3B30] text-white hover:bg-red-600 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.25em] rounded-full shadow-[0_0_30px_rgba(255,59,48,0.45)] hover:shadow-[0_0_50px_rgba(255,59,48,0.75)] transition-all duration-300 cursor-pointer whitespace-nowrap"
        >
          <span>GET IN TOUCH</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            &rarr;
          </span>
        </a>

      </div>
    </section>
  );
}

export default LetsBuildSection;
