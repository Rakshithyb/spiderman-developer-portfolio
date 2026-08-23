"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const DEFAULT_TOTAL_FRAMES = 109;

interface SpiderManScrollCanvasProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  totalFrames?: number;
  onFrameUpdate?: (currentFrame: number, progress: number) => void;
}

export default function SpiderManScrollCanvas({ 
  containerRef, 
  totalFrames = DEFAULT_TOTAL_FRAMES,
  onFrameUpdate
}: SpiderManScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const animationFrameIdRef = useRef<number | null>(null);
  const lastDrawnFrameRef = useRef<number>(-1);

  // Helper to get exact frame path
  const getFrameUrl = (index: number) => {
    const frameNum = String(index + 1).padStart(3, "0");
    return `/images/spiderman-frames/ezgif-frame-${frameNum}.jpg`;
  };

  // Draw a given frame index to canvas with aspect-ratio preservation (contain)
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imgIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(frameIndex)));
    const img = imagesRef.current[imgIndex];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    // Fill canvas background with clean white
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Calculate aspect ratio containment
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgAspect = imgWidth / imgHeight;
    const canvasAspect = canvasWidth / canvasHeight;

    let drawWidth: number;
    let drawHeight: number;

    if (canvasAspect > imgAspect) {
      drawHeight = canvasHeight;
      drawWidth = drawHeight * imgAspect;
    } else {
      drawWidth = canvasWidth;
      drawHeight = drawWidth / imgAspect;
    }

    const offsetX = (canvasWidth - drawWidth) / 2;
    const offsetY = (canvasHeight - drawHeight) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    lastDrawnFrameRef.current = imgIndex;
  }, []);

  // Update canvas size to match container and DPR
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    const displayWidth = Math.floor(rect.width);
    const displayHeight = Math.floor(rect.height);

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      // Force redraw after resize
      lastDrawnFrameRef.current = -1;
      drawFrame(currentFrameRef.current);
    }
  }, [drawFrame]);

  // Preload all frames in memory
  useEffect(() => {
    let count = 0;
    const images: HTMLImageElement[] = new Array(totalFrames);

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);

      img.onload = () => {
        count++;
        setLoadedCount(count);

        // Draw first frame as soon as frame 0 loads so canvas is instantly visible
        if (i === 0) {
          drawFrame(0);
        }

        if (count === totalFrames) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        // Continue even if an image fails to load
        count++;
        setLoadedCount(count);
      };

      images[i] = img;
    }

    imagesRef.current = images;

    return () => {
      // Cleanup image sources
      images.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
    };
  }, [drawFrame]);

  // Handle scroll calculation
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollableDistance = rect.height - viewportHeight;

      if (scrollableDistance <= 0) return;

      // Calculate how far down the user has scrolled through the container
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));

      // Calculate target frame index
      targetFrameRef.current = progress * (totalFrames - 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [containerRef]);

  // RAF loop for smooth lerp frame updates
  useEffect(() => {
    const animate = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;

      // Smooth lerp factor (0.18 for fluid, responsive scrolling)
      const diff = target - current;

      if (Math.abs(diff) > 0.001) {
        currentFrameRef.current += diff * 0.18;
      } else {
        currentFrameRef.current = target;
      }

      const roundedFrame = Math.round(currentFrameRef.current);
      if (roundedFrame !== lastDrawnFrameRef.current) {
        drawFrame(currentFrameRef.current);
      }

      if (onFrameUpdate) {
        onFrameUpdate(currentFrameRef.current, currentFrameRef.current / (totalFrames - 1));
      }

      animationFrameIdRef.current = requestAnimationFrame(animate);
    };

    animationFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [drawFrame]);

  // Window resize listener
  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [resizeCanvas]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-white overflow-hidden">
      {/* HTML5 Canvas */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-contain pointer-events-none"
      />

      {/* Subtle Loading Progress Bar (fades out when fully preloaded) */}
      {!isLoaded && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-30 transition-opacity duration-500">
          <div className="w-48 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-600 transition-all duration-150 ease-out rounded-full"
              style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-gray-500 font-semibold">
            Loading Spider-Man Sequence ({Math.round((loadedCount / totalFrames) * 100)}%)
          </span>
        </div>
      )}
    </div>
  );
}
