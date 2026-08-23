"use client";

import React, { useState, useEffect, useRef } from "react";
import { User } from "lucide-react";

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Track scroll position to blend header background dynamically with sections
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect active section based on scroll position
      const sections = ["contact", "skills", "projects", "about"];
      let current = "top";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track cursor position inside header pill for reactive spotlight
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "top" || id === "") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-6">

        {/* Floating Glass Capsule Navbar Bar */}
        <div
          ref={headerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`pointer-events-auto relative flex items-center justify-between h-14 sm:h-16 px-6 sm:px-8 rounded-full transition-all duration-500 overflow-hidden ${isScrolled
            ? "bg-neutral-950/80 backdrop-blur-2xl border border-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
            : "bg-neutral-950/35 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            }`}
        >
          {/* Reactive Cursor Spotlight Glow */}
          {isHovered && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
              style={{
                background: `radial-gradient(160px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 59, 48, 0.25), transparent 80%)`,
              }}
            />
          )}

          {/* Left Brand Identity: Glowing Dot + Dev Architect */}
          <a
            href="#"
            onClick={(e) => scrollToSection(e, "top")}
            className="relative z-10 flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-3 h-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3B30] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3B30] shadow-[0_0_10px_#FF3B30]" />
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-white font-black group-hover:text-[#FF3B30] transition-colors duration-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Dev Architect
            </span>
          </a>

          {/* Center Navigation Links (Light-Up Buttons on Hover) */}
          <nav className="relative z-10 hidden md:flex items-center gap-1.5 lg:gap-3">
            {[
              { name: "Home", id: "top" },
              { name: "About", id: "about" },
              { name: "Projects", id: "projects" },
              { name: "Skills", id: "skills" },
              { name: "Contact", id: "contact" },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer px-4 py-1.5 rounded-full font-bold relative ${isActive
                    ? "text-white bg-white/15 border border-white/20 shadow-[0_0_15px_rgba(255,59,48,0.3)] backdrop-blur-md"
                    : "text-gray-300 hover:text-white hover:bg-white/10 hover:border hover:border-white/15 hover:drop-shadow-[0_0_10px_rgba(255,59,48,0.8)]"
                    }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA: "Let's Talk —" & User Icon */}
          <div className="relative z-10 flex items-center gap-4 sm:gap-6">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              className="group relative hidden sm:inline-flex items-center font-mono text-xs uppercase tracking-widest text-[#FF3B30] hover:text-white transition-all duration-300 font-bold cursor-pointer hover:drop-shadow-[0_0_12px_rgba(255,59,48,0.9)]"
            >
              <span className="mr-2.5">Let&apos;s Talk</span>
              <div className="h-[2px] w-4 bg-[#FF3B30] group-hover:w-8 group-hover:bg-white group-hover:shadow-[0_0_10px_#FF3B30] transition-all duration-300" />
            </a>

            {/* Profile Avatar Icon */}
            <div className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-950 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)] cursor-pointer">
              <User className="w-4 h-4 text-neutral-950" />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
