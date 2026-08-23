"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  SHOWCASE_PROJECTS,
  SHOWCASE_CERTIFICATES,
  DAILY_TECH_STACK,
  ProjectItem,
  CertificateItem,
  TechIconItem,
} from "@/lib/constants/projects";

// External Arrow Link Icon
function ArrowUpRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M7 17L17 7M17 7H7M17 7V17"
      />
    </svg>
  );
}

// GitHub SVG Icon Component
function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Custom Tech Brand SVGs
function TechStackBrandIcon({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "html5":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718h11.838l.232-2.583H5.666l.696 8.019h9.194l-.396 4.417-3.21.874-3.245-.874-.207-2.316H5.941l.386 4.354L11.97 21.1l5.632-1.558.749-8.342H8.531z" />
        </svg>
      );
    case "css3":
      return (
        <div className="w-10 h-10 rounded-lg bg-[#1572B6]/20 border border-[#1572B6]/40 flex items-center justify-center font-black text-xs text-[#1572B6]">
          CSS3
        </div>
      );
    case "javascript":
      return (
        <div className="w-10 h-10 rounded-md bg-[#F7DF1E] text-black font-black flex items-end justify-end p-1 text-sm tracking-tighter shadow-sm">
          JS
        </div>
      );
    case "typescript":
      return (
        <div className="w-10 h-10 rounded-md bg-[#3178C6] text-white font-black flex items-end justify-end p-1 text-sm tracking-tighter shadow-sm">
          TS
        </div>
      );
    case "react":
      return (
        <svg className="w-10 h-10 animate-[spin_12s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="4">
          <circle cx="50" cy="50" r="10" fill={color} />
          <ellipse cx="50" cy="50" rx="40" ry="15" />
          <ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(120 50 50)" />
        </svg>
      );
    case "nextjs":
      return (
        <div className="w-10 h-10 rounded-full bg-white text-black font-black flex items-center justify-center text-xs tracking-tighter shadow-md">
          NEXT
        </div>
      );
    case "nodejs":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm-1 14.5v-5l-4-2.3v3.7l4 3.6zm2 0l4-3.6v-3.7l-4 2.3v5z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case "python":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24">
          <path fill="#3776AB" d="M11.892 0c-5.176 0-4.856 2.246-4.856 2.246v2.327h4.94v.696H5.068S2 4.877 2 10.1c0 5.225 2.678 5.04 2.678 5.04h1.603v-2.261s-.087-2.7 2.656-2.7h4.555s2.51.043 2.51-2.438V3.064S16.597 0 11.892 0z" />
          <path fill="#FFD43B" d="M12.108 24c5.176 0 4.856-2.246 4.856-2.246v-2.327h-4.94v-.696h6.908s3.068.392 3.068-4.83c0-5.225-2.678-5.04-2.678-5.04h-1.603v2.261s.087 2.7-2.656 2.7h-4.555s-2.51-.043-2.51 2.438v4.779S7.403 24 12.108 24z" />
        </svg>
      );
    case "firebase":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M3.89 15.672L6.56 2.422a.75.75 0 011.39-.126l2.36 4.673-10.42 8.703zm16.22-3.141l-2.45-12.06a.75.75 0 00-1.38-.178l-2.82 5.5-3.32-6.49a.75.75 0 00-1.34 0L1.13 18.23l9.88 5.54a2 2 0 001.96 0l9.88-5.54-2.74-5.7z" />
        </svg>
      );
    case "git":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.216 1.379-.06 1.889.45.517.518.667 1.26.442 1.91l2.674 2.673c.65-.225 1.392-.075 1.91.442.716.717.716 1.878 0 2.595-.717.717-1.878.717-2.595 0-.543-.544-.683-1.332-.42-1.996l-2.5-2.5v6.552c.18.08.35.19.49.33.717.717.717 1.878 0 2.595-.717.717-1.878.717-2.595 0-.717-.717-.717-1.878 0-2.595.17-.17.37-.29.58-.37V9.08c-.21-.08-.41-.2-.58-.37-.54-.54-.68-1.33-.42-1.99L6.84 3.99.452 10.38c-.603.604-.603 1.582 0 2.188l10.48 10.478c.603.603 1.582.603 2.187 0l10.427-10.428c.604-.604.604-1.582 0-2.188z" />
        </svg>
      );
    case "github":
      return <GithubIcon className="w-10 h-10 text-white" />;
    case "vercel":
      return (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill={color}>
          <path d="M12 1L24 22H0L12 1z" />
        </svg>
      );
    case "netlify":
      return (
        <div className="w-10 h-10 rounded-lg bg-[#00C7B7]/20 border border-[#00C7B7]/40 flex items-center justify-center font-mono font-extrabold text-xs text-[#00C7B7]">
          NET
        </div>
      );
    case "terminal":
      return (
        <div className="w-10 h-10 rounded-lg bg-[#030d1f] border border-[#4AF626]/50 flex items-center justify-center font-mono font-bold text-xs text-[#4AF626] shadow-[0_0_10px_rgba(74,246,38,0.3)]">
          &gt;_
        </div>
      );
    default:
      return <div className="w-10 h-10 rounded-full bg-white/20" />;
  }
}

// Real Project Card (Reference Design + Rakshith YB Real Projects)
function ShowcaseProjectCard({ project }: { project: ProjectItem }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>("translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTransformStyle(`perspective(1000px) translate3d(${normX * 8}px, ${normY * 8}px, 8px) rotateX(${-normY * 6}deg) rotateY(${normX * 6}deg) scale(1.01)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)");
  };

  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group rounded-2xl bg-[#050d1c]/90 border border-neutral-800/90 p-6 md:p-7 flex flex-col justify-between min-h-[250px] hover:border-neutral-700 transition-all duration-300 cursor-pointer shadow-lg"
      style={{ transform: transformStyle, transformStyle: "preserve-3d" }}
    >
      {/* Top Header: Badge + Year */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF3B30] border border-red-900/60 bg-red-950/20 px-2.5 py-1 rounded font-bold">
          {project.badge || project.category}
        </span>
        <span className="font-mono text-xs text-neutral-400 font-semibold">
          2026
        </span>
      </div>

      {/* Center Title & Subtitle */}
      <div className="my-auto py-4">
        <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight leading-snug group-hover:text-[#00AEFF] transition-colors">
          {project.title}
        </h3>
        <p className="font-sans text-xs text-neutral-400 pt-1.5 line-clamp-2">
          {project.subtitle}
        </p>
      </div>

      {/* Bottom Footer: Tech Tags + Arrow Link */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-800/40">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-neutral-400 border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="w-9 h-9 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-neutral-600 transition-all">
          <ArrowUpRightIcon className="w-4 h-4" />
        </div>
      </div>
    </a>
  );
}

// Real Certificate Card (Reference Design + Rakshith YB Real Resume Certificates)
function ShowcaseCertificateCard({ certificate }: { certificate: CertificateItem }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>("translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setTransformStyle(`perspective(1000px) translate3d(${normX * 8}px, ${normY * 8}px, 8px) rotateX(${-normY * 6}deg) rotateY(${normX * 6}deg) scale(1.01)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)");
  };

  return (
    <a
      href={certificate.verificationUrl}
      target="_blank"
      rel="noopener noreferrer"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group rounded-2xl bg-[#050d1c]/90 border border-neutral-800/90 p-6 md:p-7 flex flex-col justify-between min-h-[250px] hover:border-neutral-700 transition-all duration-300 cursor-pointer shadow-lg"
      style={{ transform: transformStyle, transformStyle: "preserve-3d" }}
    >
      {/* Top Header: Issuer Badge + Issue Year */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF3B30] border border-red-900/60 bg-red-950/20 px-2.5 py-1 rounded font-bold">
          {certificate.issuer}
        </span>
        <span className="font-mono text-xs text-neutral-400 font-semibold">
          {certificate.issueDate}
        </span>
      </div>

      {/* Center Title */}
      <div className="my-auto py-4">
        <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight leading-snug group-hover:text-[#00AEFF] transition-colors">
          {certificate.title}
        </h3>
      </div>

      {/* Bottom Footer: Tags + Arrow Button */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-800/40">
        <div className="flex flex-wrap gap-2">
          {certificate.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-neutral-400 border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="w-9 h-9 rounded-full border border-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-neutral-600 transition-all">
          <ArrowUpRightIcon className="w-4 h-4" />
        </div>
      </div>
    </a>
  );
}

// Interactive Tech Card with Custom Cursor Spotlight Glow & Scale Animation Restored
function InteractiveTechCard({ tech }: { tech: TechIconItem }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCursorPos({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group flex flex-col items-center justify-center p-6 md:p-8 rounded-2xl md:rounded-3xl bg-[#050d1c]/90 border border-neutral-800/90 backdrop-blur-md overflow-hidden cursor-pointer transition-all duration-300 select-none min-h-[140px] md:min-h-[160px]"
      style={{
        boxShadow: isHovered
          ? `0 0 30px ${tech.color}44, inset 0 0 20px ${tech.color}22`
          : "none",
        borderColor: isHovered ? `${tech.color}AA` : "rgba(38, 38, 38, 0.9)",
        transform: isHovered ? "scale(1.05) translateY(-4px)" : "scale(1) translateY(0)",
      }}
    >
      {/* Dynamic Cursor Spotlight Radial Glow matched to tech brand color */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
          style={{
            background: `radial-gradient(140px circle at ${cursorPos.x}px ${cursorPos.y}px, ${tech.glowColor}, transparent 75%)`,
          }}
        />
      )}

      {/* Brand Icon with Dynamic Glow */}
      <div
        className="relative z-10 transition-transform duration-300 group-hover:scale-110"
        style={{
          filter: isHovered ? `drop-shadow(0 0 12px ${tech.color})` : "none",
        }}
      >
        <TechStackBrandIcon type={tech.iconType} color={tech.color} />
      </div>

      {/* Technology Label */}
      <span
        className="relative z-10 font-mono text-[11px] md:text-xs font-black tracking-widest uppercase transition-colors duration-300 pt-3"
        style={{
          color: isHovered ? tech.color : "#9CA3AF",
        }}
      >
        {tech.name}
      </span>
    </div>
  );
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"projects" | "certificates" | "techstack">("certificates");
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Entrance Parallax
  useEffect(() => {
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
        containerRef.current.style.transform = `translateY(${((1 - t) * 20).toFixed(1)}px)`;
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
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full min-h-screen bg-transparent text-[#F5F5F5] py-24 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden flex flex-col justify-center select-none"
    >
      <div
        ref={containerRef}
        className="relative z-10 max-w-7xl w-full mx-auto flex flex-col items-start space-y-10 transition-all duration-75"
        style={{ opacity: 0, transform: "translateY(20px)" }}
      >

        {/* Section Top Header: Eyebrow + PORTFOLIO SHOWCASE */}
        <div className="flex flex-col items-start text-left space-y-2">

          {/* Eyebrow Label with Dot */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF3B30] font-bold">
              CREDENTIALS &amp; VALIDATION
            </span>
          </div>

          {/* Main Title: PORTFOLIO / SHOWCASE */}
          <div className="flex flex-col space-y-0 leading-none pt-1">
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
              PORTFOLIO
            </h2>
            <span className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-[#00AEFF] tracking-tight leading-none pt-1 drop-shadow-[0_4px_30px_rgba(0,174,255,0.3)]">
              SHOWCASE
            </span>
          </div>

        </div>

        {/* Tab Switcher Capsule Bar */}
        <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-neutral-950/90 border border-neutral-800 shadow-xl">
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${activeTab === "projects"
              ? "border border-[#00AEFF] bg-cyan-950/40 text-[#00AEFF] shadow-[0_0_15px_rgba(0,174,255,0.25)]"
              : "text-neutral-400 hover:text-white"
              }`}
          >
            Projects
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${activeTab === "certificates"
              ? "border border-[#00AEFF] bg-cyan-950/40 text-[#00AEFF] shadow-[0_0_15px_rgba(0,174,255,0.25)]"
              : "text-neutral-400 hover:text-white"
              }`}
          >
            Certificates
          </button>

          <button
            onClick={() => setActiveTab("techstack")}
            className={`px-6 py-2 rounded-full font-mono text-xs font-semibold tracking-wider transition-all duration-300 ${activeTab === "techstack"
              ? "border border-[#00AEFF] bg-cyan-950/40 text-[#00AEFF] shadow-[0_0_15px_rgba(0,174,255,0.25)]"
              : "text-neutral-400 hover:text-white"
              }`}
          >
            Tech Stack
          </button>
        </div>

        {/* Projects View (Rakshith YB Real Projects) */}
        {activeTab === "projects" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {SHOWCASE_PROJECTS.map((project) => (
              <ShowcaseProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}

        {/* Certificates View (Rakshith YB Real Certificates from Resume) */}
        {activeTab === "certificates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {SHOWCASE_CERTIFICATES.map((certificate) => (
              <ShowcaseCertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        )}

        {/* Tech Stack View (Restored Interactive Animated Tech Brand Cards) */}
        {activeTab === "techstack" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full">
            {DAILY_TECH_STACK.map((tech) => (
              <InteractiveTechCard key={tech.id} tech={tech} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default ProjectsSection;
