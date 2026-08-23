"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { HERO_CALIBRATION } from "@/lib/constants/hero";

export default function PortraitReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let currentAlpha = 0; // 0 = Spider-Man fully visible, 1 = Developer portrait revealed
    let targetAlpha = 0;

    // Smooth lerp tracking variables for 3D tilt & parallax
    let currentRotateX = 0;
    let currentRotateY = 0;
    let currentShiftX = 0;
    let currentShiftY = 0;

    const updatePosition = (clientX: number, clientY: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      targetX = clientX - rect.left;
      targetY = clientY - rect.top;
    };

    const onMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onMouseEnter = () => { targetAlpha = 1; };
    const onMouseLeave = () => {
      targetAlpha = 0;
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        targetX = rect.width / 2;
        targetY = rect.height / 2;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      targetAlpha = 1;
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchEnd = () => { targetAlpha = 0; };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", onMouseMove);
      container.addEventListener("mouseenter", onMouseEnter);
      container.addEventListener("mouseleave", onMouseLeave);

      container.addEventListener("touchmove", onTouchMove, { passive: true });
      container.addEventListener("touchstart", onTouchStart, { passive: true });
      container.addEventListener("touchend", onTouchEnd, { passive: true });
      
      // Initialize cursor target to center
      const rect = container.getBoundingClientRect();
      mouseX = rect.width / 2;
      mouseY = rect.height / 2;
      targetX = mouseX;
      targetY = mouseY;
    }

    let animationFrameId: number;

    const animate = () => {
      mouseX += (targetX - mouseX) * 0.12;
      mouseY += (targetY - mouseY) * 0.12;
      currentAlpha += (targetAlpha - currentAlpha) * 0.12;

      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const width = rect.width || 1;
        const height = rect.height || 1;

        // Normalized offsets from center (-1 to 1)
        const normX = Math.max(-1, Math.min(1, (mouseX - width / 2) / (width / 2)));
        const normY = Math.max(-1, Math.min(1, (mouseY - height / 2) / (height / 2)));

        // Target 3D tilt & parallax translation (Spider-Man turns toward cursor)
        const targetRotateY = normX * 16;  // Turn head left / right
        const targetRotateX = -normY * 16; // Tilt head up / down
        const targetShiftX = normX * 14;   // Parallax translation
        const targetShiftY = normY * 14;

        currentRotateX += (targetRotateX - currentRotateX) * 0.1;
        currentRotateY += (targetRotateY - currentRotateY) * 0.1;
        currentShiftX += (targetShiftX - currentShiftX) * 0.1;
        currentShiftY += (targetShiftY - currentShiftY) * 0.1;

        // Set CSS variables for 3D tilt, parallax & mask reveal hole
        containerRef.current.style.setProperty('--cursor-x', `${mouseX.toFixed(1)}px`);
        containerRef.current.style.setProperty('--cursor-y', `${mouseY.toFixed(1)}px`);
        containerRef.current.style.setProperty('--rotate-x', `${currentRotateX.toFixed(2)}deg`);
        containerRef.current.style.setProperty('--rotate-y', `${currentRotateY.toFixed(2)}deg`);
        containerRef.current.style.setProperty('--shift-x', `${currentShiftX.toFixed(2)}px`);
        containerRef.current.style.setProperty('--shift-y', `${currentShiftY.toFixed(2)}px`);
        
        const centerAlpha = Math.max(0, 1 - currentAlpha);
        const midAlpha = Math.min(1, centerAlpha + 0.4);
        containerRef.current.style.setProperty('--mask-center', `rgba(0,0,0,${centerAlpha.toFixed(3)})`);
        containerRef.current.style.setProperty('--mask-mid', `rgba(0,0,0,${midAlpha.toFixed(3)})`);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (container) {
        container.removeEventListener("mousemove", onMouseMove);
        container.removeEventListener("mouseenter", onMouseEnter);
        container.removeEventListener("mouseleave", onMouseLeave);

        container.removeEventListener("touchmove", onTouchMove);
        container.removeEventListener("touchstart", onTouchStart);
        container.removeEventListener("touchend", onTouchEnd);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[450px] md:h-[550px] lg:h-[650px] flex items-center justify-center overflow-hidden cursor-crosshair group select-none"
      style={{
        '--cursor-x': '50%',
        '--cursor-y': '50%',
        '--rotate-x': '0deg',
        '--rotate-y': '0deg',
        '--shift-x': '0px',
        '--shift-y': '0px',
        '--mask-center': 'rgba(0,0,0,1)',
        '--mask-mid': 'rgba(0,0,0,1)',
        perspective: '1000px',
      } as React.CSSProperties}
    >
      {/* Spider-Sense Red Aura Glow Spotlight following cursor */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: 'radial-gradient(280px circle at var(--cursor-x) var(--cursor-y), rgba(255, 59, 48, 0.25), transparent 75%)',
        }}
      />
      
      {/* BOTTOM LAYER: Approved Developer Portrait */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-100 ease-out"
        style={{
          transform: `scale(${HERO_CALIBRATION.PORTRAIT.SCALE}) translate3d(var(--shift-x), var(--shift-y), 0px) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))`,
          transformOrigin: HERO_CALIBRATION.PORTRAIT.TRANSFORM_ORIGIN,
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src="/images/developer-portrait-approved.png"
          alt="Rakshith YB"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
          style={{
            objectFit: "contain",
            objectPosition: HERO_CALIBRATION.PORTRAIT.OBJECT_POSITION,
            left: HERO_CALIBRATION.PORTRAIT.POSITION_X,
            top: HERO_CALIBRATION.PORTRAIT.POSITION_Y,
            transform: "translate(-50%, -50%)",
          }}
          priority
        />
      </div>

      {/* TOP LAYER: Spider-Man Mask with 3D Tilt & Mask Hole Reveal */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none transition-transform duration-100 ease-out z-10"
        style={{
          maskImage: "radial-gradient(circle 180px at var(--cursor-x) var(--cursor-y), var(--mask-center) 0%, var(--mask-mid) 45%, black 100%)",
          WebkitMaskImage: "radial-gradient(circle 180px at var(--cursor-x) var(--cursor-y), var(--mask-center) 0%, var(--mask-mid) 45%, black 100%)",
          transform: `scale(${HERO_CALIBRATION.SPIDER_MAN.SCALE}) translate3d(var(--shift-x), var(--shift-y), 0px) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))`,
          transformOrigin: HERO_CALIBRATION.SPIDER_MAN.TRANSFORM_ORIGIN,
          transformStyle: "preserve-3d",
        }}
      >
        <div 
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/images/spider-man-mask.png"
            alt="Spider-Man Mask"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
            style={{
              objectFit: "contain",
              objectPosition: HERO_CALIBRATION.SPIDER_MAN.OBJECT_POSITION,
              left: HERO_CALIBRATION.SPIDER_MAN.POSITION_X,
              top: HERO_CALIBRATION.SPIDER_MAN.POSITION_Y,
              transform: "translate(-50%, -50%)"
            }}
            priority
          />
        </div>
      </div>

      {/* Interactive Cursor Indicator Prompt */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold bg-neutral-900/80 px-3.5 py-1.5 rounded-full border border-neutral-800 backdrop-blur-md pointer-events-none opacity-90 group-hover:opacity-40 transition-opacity duration-300 z-20 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-ping" />
        <span>MOVE CURSOR TO REVEAL DEVELOPER</span>
      </div>
      
    </div>
  );
}
