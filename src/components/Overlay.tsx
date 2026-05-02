"use client";

import React from "react";
import { motion, useTransform, MotionValue } from "framer-motion";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

const Overlay: React.FC<OverlayProps> = ({ scrollYProgress }) => {
  // Opacity transforms for each section
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.22], [1, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.26, 0.38, 0.52], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.58, 0.72, 0.88], [0, 1, 0]);

  // Parallax movement
  const y1 = useTransform(scrollYProgress, [0, 0.22], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0.26, 0.52], [60, -60]);
  const y3 = useTransform(scrollYProgress, [0.58, 0.88], [60, -60]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 w-full h-full select-none">
      {/* Section 1: Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="flex h-screen w-full flex-col items-center justify-center px-6 text-center"
      >
        <span className="text-sm font-medium tracking-[0.4em] uppercase text-indigo-400 mb-6 block">
          Cybersecurity & Software Engineering
        </span>
        <h1 className="text-5xl font-extrabold tracking-tight md:text-8xl lg:text-9xl bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/60 drop-shadow-sm leading-none max-w-5xl uppercase">
          Somunath Sahu
        </h1>
        <p className="mt-6 text-lg font-light uppercase tracking-[0.4em] text-white/50 md:text-xl max-w-2xl">
          Building secure digital environments and intelligent software solutions
        </p>
      </motion.div>

      {/* Section 2: Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="flex h-screen w-full flex-col justify-center px-8 md:px-24 max-w-6xl mx-auto"
      >
        <div className="max-w-2xl bg-black/40 backdrop-blur-[4px] p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl shadow-black/60">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-teal-400 mb-4 block">
            About Me
          </span>
          <h2 className="text-3xl font-bold md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/60">
            A secure foundation.
          </h2>
          <p className="mt-6 text-base text-white/50 md:text-lg leading-relaxed font-light">
            Motivated Cybersecurity student with hands-on knowledge in software development, intrusion detection, system vulnerabilities, and AI/ML data-driven approaches.
          </p>
        </div>
      </motion.div>

      {/* Section 3: Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="flex h-screen w-full flex-col items-end justify-center px-8 md:px-24 max-w-6xl mx-auto"
      >
        <div className="max-w-2xl text-right bg-black/40 backdrop-blur-[4px] p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl shadow-black/60">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase text-pink-400 mb-4 block">
            The Vision
          </span>
          <h2 className="text-3xl font-bold md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white/90 via-white to-white/70">
            Bridging security & dev.
          </h2>
          <p className="mt-6 text-base text-white/50 md:text-lg leading-relaxed font-light">
            Solving real-world security and software problems with a modern full-stack toolkit and top-tier industrial workflows.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Overlay;


