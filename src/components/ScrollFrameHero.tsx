"use client";

import React, { useRef, useCallback } from "react";
import { useScrollFrames, UseScrollFramesOptions } from "@/hooks/useScrollFrames";
import ScrollFrameHeroOverlay, { ScrollFrameHeroOverlayRef } from "./ScrollFrameHeroOverlay";

export interface ScrollFrameHeroProps extends UseScrollFramesOptions {
  className?: string;
  placeholderUrl?: string;
}

export const ScrollFrameHero: React.FC<ScrollFrameHeroProps> = ({
  totalFrames = 109,
  dirPath = "/images/spiderman-frames",
  getFrameUrl,
  desktopMultiplier = 8,
  mobileMultiplier = 4,
  playMode = "autoplay",
  fps = 15,
  className = "",
  placeholderUrl = "/images/spiderman-frames/ezgif-frame-001.jpg",
}) => {
  const overlayRef = useRef<ScrollFrameHeroOverlayRef>(null);

  const handleProgressUpdate = useCallback((progress: number, frame: number) => {
    if (overlayRef.current) {
      overlayRef.current.updateProgress(progress, frame);
    }
  }, []);

  const {
    containerRef,
    canvasRef,
    isLoaded,
    loadProgress,
    multiplier,
    isReducedMotion,
    isAutoplayComplete,
  } = useScrollFrames({
    totalFrames,
    dirPath,
    getFrameUrl,
    desktopMultiplier,
    mobileMultiplier,
    playMode,
    fps,
    onProgressUpdate: handleProgressUpdate,
  });

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-screen overflow-hidden bg-[#030a16] flex items-center justify-center ${className}`}
    >
      {/* Placeholder / Blur-Up Frame */}
      <img
        src={placeholderUrl}
        alt="Frame sequence placeholder"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 filter blur-sm scale-105 pointer-events-none ${
          isLoaded ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Core Canvas Rendering Surface */}
      <canvas
        ref={canvasRef}
        className="relative w-full h-full object-cover block touch-none z-10"
      />

      {/* Ultra-Light Radial Vignette Overlay (Leaves Spider-Man Bright & Crisp) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_75%,rgba(0,0,0,0.1)100%)] z-15" />

      {/* Very Light & Soft Bottom Transition Shadow */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#030a16]/30 z-20" />

      {/* Cinematic Synchronized Text Overlay */}
      <ScrollFrameHeroOverlay ref={overlayRef} />

      {/* Lightweight Loading Bar Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#030a16]/95 backdrop-blur-md p-6">
          <div className="flex flex-col items-center space-y-4 max-w-xs w-full">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF3B30] font-bold">
              LOADING CINEMATIC INTRO... {loadProgress}%
            </span>
            
            {/* Thin Progress Bar Track */}
            <div className="w-full h-[2px] bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF3B30] transition-all duration-150 ease-out rounded-full shadow-[0_0_8px_#FF3B30]"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollFrameHero;
