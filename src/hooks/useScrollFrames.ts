"use client";

import { useEffect, useState, useRef, useCallback } from "react";

export interface UseScrollFramesOptions {
  totalFrames?: number;
  dirPath?: string;
  getFrameUrl?: (index: number) => string;
  desktopMultiplier?: number;
  mobileMultiplier?: number;
  playMode?: "autoplay" | "scroll";
  fps?: number;
  onProgressUpdate?: (progress: number, frame: number) => void;
}

export interface UseScrollFramesReturn {
  containerRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  scrollProgress: number;
  currentFrameIndex: number;
  loadedCount: number;
  isLoaded: boolean;
  loadProgress: number;
  multiplier: number;
  isReducedMotion: boolean;
  isAutoplayComplete: boolean;
}

export function useScrollFrames({
  totalFrames = 109,
  dirPath = "/images/spiderman-frames",
  getFrameUrl,
  desktopMultiplier = 8,
  mobileMultiplier = 4,
  playMode = "autoplay",
  fps = 15,
  onProgressUpdate,
}: UseScrollFramesOptions = {}): UseScrollFramesReturn {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [multiplier, setMultiplier] = useState<number>(desktopMultiplier);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);
  const [isAutoplayComplete, setIsAutoplayComplete] = useState<boolean>(false);

  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Frame URL resolver
  const resolveFrameUrl = useCallback(
    (index: number) => {
      if (getFrameUrl) return getFrameUrl(index);
      const frameNum = String(index + 1).padStart(3, "0");
      if (dirPath.includes("spiderman-frames")) {
        return `${dirPath}/ezgif-frame-${frameNum}.jpg`;
      }
      return `${dirPath}/frame_${frameNum}.webp`;
    },
    [dirPath, getFrameUrl]
  );

  // 1. Detect Screen Size & Prefers-Reduced-Motion
  useEffect(() => {
    const handleResizeMultiplier = () => {
      const isMobile = window.innerWidth < 768;
      setMultiplier(isMobile ? mobileMultiplier : desktopMultiplier);
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    handleResizeMultiplier();
    window.addEventListener("resize", handleResizeMultiplier, { passive: true });
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMotionChange);
    }

    return () => {
      window.removeEventListener("resize", handleResizeMultiplier);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMotionChange);
      }
    };
  }, [desktopMultiplier, mobileMultiplier]);

  // 2. Async Preload All 109 Frames
  useEffect(() => {
    let isCancelled = false;
    const loadedImages: HTMLImageElement[] = new Array(totalFrames);
    let count = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = resolveFrameUrl(i);

      const onFrameLoad = () => {
        if (isCancelled) return;
        count++;
        setLoadedCount(count);
        if (count === totalFrames) {
          setIsLoaded(true);
        }
      };

      img.onload = onFrameLoad;
      img.onerror = onFrameLoad;
      loadedImages[i] = img;
    }

    setImages(loadedImages);

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, resolveFrameUrl]);

  // 3. Draw Canvas Frame Helper (Aspect Cover + High-DPI Sharpness)
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[frameIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (displayWidth === 0 || displayHeight === 0) return;

    const targetWidth = Math.floor(displayWidth * dpr);
    const targetHeight = Math.floor(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    ctx.clearRect(0, 0, targetWidth, targetHeight);

    // Object-fit cover scaling
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = targetWidth / targetHeight;

    let drawWidth = targetWidth;
    let drawHeight = targetHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = targetWidth / imgRatio;
      offsetY = (targetHeight - drawHeight) / 2;
    } else {
      drawWidth = targetHeight * imgRatio;
      offsetX = (targetWidth - drawWidth) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [images]);

  // 4. Continuous Infinite Loop Playback Engine (15 FPS)
  useEffect(() => {
    if (!isLoaded || images.length === 0) return;

    if (isReducedMotion) {
      setScrollProgress(0.32);
      if (onProgressUpdate) onProgressUpdate(0.32, 34);
      drawFrame(34);
      setIsAutoplayComplete(true);
      return;
    }

    startTimeRef.current = null;

    const animateLoop = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsedSeconds = (timestamp - startTimeRef.current) / 1000;
      const rawFrameIndex = Math.floor(elapsedSeconds * fps);
      const targetFrameIndex = rawFrameIndex % totalFrames;

      const progress = targetFrameIndex / (totalFrames - 1);
      setScrollProgress(progress);

      if (onProgressUpdate) {
        onProgressUpdate(progress, targetFrameIndex);
      }

      if (targetFrameIndex !== lastDrawnFrameRef.current) {
        lastDrawnFrameRef.current = targetFrameIndex;
        drawFrame(targetFrameIndex);
      }

      rafIdRef.current = requestAnimationFrame(animateLoop);
    };

    rafIdRef.current = requestAnimationFrame(animateLoop);
    setIsAutoplayComplete(true);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isLoaded, images, fps, totalFrames, drawFrame, onProgressUpdate, isReducedMotion]);

  const currentFrameIndex = isReducedMotion
    ? 34
    : Math.min(totalFrames - 1, Math.max(0, Math.floor(scrollProgress * (totalFrames - 1))));

  const loadProgress = totalFrames > 0 ? Math.min(100, Math.round((loadedCount / totalFrames) * 100)) : 0;

  return {
    containerRef,
    canvasRef,
    scrollProgress,
    currentFrameIndex,
    loadedCount,
    isLoaded,
    loadProgress,
    multiplier,
    isReducedMotion,
    isAutoplayComplete,
  };
}
