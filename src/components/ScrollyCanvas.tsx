"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 80;
const SEQUENCE_PATH = "/sequence/";

const ScrollyCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0-1) to frame index (0-79)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images
    const preloadImages = async () => {
      const promises = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        // Filenames: frame_00_delay-0.062s.png
        const indexStr = i.toString().padStart(2, "0");
        img.src = `${SEQUENCE_PATH}frame_${indexStr}_delay-0.062s.png`;
        promises.push(
          new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve; // Continue even if one fails
          })
        );
        imagesRef.current[i] = img;
      }
      await Promise.all(promises);
      setImagesLoaded(true);
      renderFrame(0); // Render first frame once loaded
    };

    preloadImages();
  }, []);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[Math.floor(index)];

    if (canvas && ctx && img) {
      // Clear and draw with object-fit: cover logic
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;

      const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const x = (canvasWidth - newWidth) / 2;
      const y = (canvasHeight - newHeight) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, x, y, newWidth, newHeight);
    }
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (imagesLoaded) {
      renderFrame(latest);
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Re-render current frame on resize
        renderFrame(frameIndex.get());
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 left-0 right-0 h-screen w-full overflow-hidden bg-[#121212]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover select-none"
        />
        
        {/* Overlay placed in same sticky container for perfect pinning */}
        {imagesLoaded && <Overlay scrollYProgress={scrollYProgress} />}

        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-white/50 bg-[#121212] z-50">
            <p className="text-sm uppercase tracking-[0.3em] animate-pulse">Loading Visual Experience...</p>
          </div>
        )}
      </div>
    </div>
  );
};


export default ScrollyCanvas;
