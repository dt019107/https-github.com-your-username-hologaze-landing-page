"use client";

import React from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Top cyber scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#3DDEED] via-[#BD00FF] to-[#3DDEED] pointer-events-none"
      />
      {children}
    </MotionConfig>
  );
}
