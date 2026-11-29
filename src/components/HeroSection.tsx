"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Button } from "@/components/ui/Button";

const SOCIAL_LINKS = [
  { name: "Twitter", href: "#footer", icon: "./assets/icon-twitter.svg" },
  { name: "Instagram", href: "#footer", icon: "./assets/icon-instagram.svg" },
  { name: "Discord", href: "#footer", icon: "./assets/icon-discord.svg" },
  { name: "Facebook", href: "#footer", icon: "./assets/icon-facebook.svg" },
];

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const copyParallaxY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const copyParallaxOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.35]);
  const visualParallaxY = useTransform(smoothScroll, [0, 1], [0, 72]);
  const waveParallaxY = useTransform(smoothScroll, [0, 1], [0, 96]);

  const springConfig = { stiffness: 140, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const hudX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const hudY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <AmbientGlow color="purple" className="-left-48 -top-24 h-[420px] w-[420px]" />
      <AmbientGlow color="cyan" className="right-[-120px] top-16 h-[480px] w-[480px]" />

      {/* Animated cyberpunk wave lines backdrop */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        style={{ y: waveParallaxY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.28 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-12 w-full"
      >
        <motion.path
          d="M-120 260C180 120 420 340 720 210C1020 80 1240 280 1560 150"
          stroke="url(#heroWave1)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: EASE_EXPO }}
        />
        <motion.path
          d="M-120 300C200 160 440 380 740 245C1040 110 1260 315 1560 190"
          stroke="url(#heroWave2)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.1, delay: 0.15, ease: EASE_EXPO }}
        />
        <motion.path
          d="M-120 220C160 80 400 300 700 175C1000 50 1220 245 1560 110"
          stroke="url(#heroWave1)"
          strokeWidth="0.75"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.0, delay: 0.25, ease: EASE_EXPO }}
        />
        <defs>
          <linearGradient id="heroWave1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#BD00FF" stopOpacity="0" />
            <stop offset="0.35" stopColor="#BD00FF" stopOpacity="0.7" />
            <stop offset="0.7" stopColor="#3DDEED" stopOpacity="0.6" />
            <stop offset="1" stopColor="#3DDEED" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWave2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3DDEED" stopOpacity="0" />
            <stop offset="0.5" stopColor="#BD00FF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#3DDEED" stopOpacity="0" />
          </linearGradient>
        </defs>
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-[1408px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column: Staggered Typography, CTAs, Socials */}
          <motion.div
            style={{ y: copyParallaxY, opacity: copyParallaxOpacity }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EXPO }}
              className="mb-6 flex flex-col gap-2"
            >
              <span className="text-[14px] md:text-[16px] uppercase tracking-[0.14em] text-white/75 font-medium">
                Virtual Headsets
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE_EXPO }}
                className="block h-px w-[163px] origin-left bg-white/30"
                aria-hidden="true"
              />
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_EXPO }}
              className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.2] tracking-[-0.02em] text-white max-w-[630px]"
            >
              Experience a new dimension of reality
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE_EXPO }}
              className="mt-7 flex items-start gap-3 max-w-[490px]"
            >
              <motion.img
                src="./assets/icon-star.svg"
                alt=""
                width={22}
                height={22}
                animate={{ rotate: [0, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="mt-0.5 size-[22px] shrink-0"
              />
              <p className="text-[16px] leading-[1.5] text-white/80">
                Step into the future with our virtual headset, come to life right before your eyes
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-5 w-full sm:w-auto"
            >
              <a href="#games" className="w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto group">
                  <span>Visit Store</span>
                  <img
                    src="./assets/icon-arrow-forward.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="size-6 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Button>
              </a>
              <a href="#features" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M14.8 9.2L13.3 13.3L9.2 14.8L10.7 10.7L14.8 9.2Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Explore</span>
                </Button>
              </a>
            </motion.div>

            {/* Social Follow Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: EASE_EXPO }}
              className="mt-10 flex flex-col gap-3.5"
            >
              <span className="text-[14px] font-medium tracking-[0.08em] text-white/80 uppercase">
                Follow Us
              </span>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    aria-label={`Follow HoloGaze on ${social.name}`}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex size-11 items-center justify-center rounded-[4px] bg-white/[0.06] border border-white/10 hover:border-[#3DDEED]/60 hover:bg-[#3DDEED]/10 transition-colors"
                  >
                    <img
                      src={social.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5 opacity-90"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Parallax VR Stage + Floating HUD */}
          <motion.div
            style={{ y: visualParallaxY }}
            className="lg:col-span-6 relative flex flex-col items-center"
          >
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1000 }}
              className="relative w-full max-w-[590px]"
            >
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: EASE_EXPO }}
                className="relative"
              >
                {/* Desktop HUD Callout: Hello, John */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: hudX, y: hudY }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:flex items-center gap-3 absolute left-0 top-6 z-20"
                >
                  <div className="flex flex-col items-end gap-4 text-[14px] font-medium text-white/90">
                    <span className="flex items-center gap-2">
                      Discover new world
                      <span className="size-2 rounded-full bg-[#3DDEED] shadow-[0_0_8px_#3DDEED]" />
                    </span>
                    <span className="flex items-center gap-2 mr-[-28px]">
                      Ultra reality
                      <span className="size-2 rounded-full bg-[#3DDEED] shadow-[0_0_8px_#3DDEED]" />
                    </span>
                  </div>
                  <div className="relative -mt-10 ml-2 px-5 py-3 border border-[#3DDEED]/50 bg-[#0E0617]/75 backdrop-blur-sm rounded-[4px] shadow-[0_0_24px_rgba(61,222,237,0.18)]">
                    <span className="text-[15px] font-medium text-[#3DDEED]">Hello, John</span>
                  </div>
                </motion.div>

                {/* Desktop HUD Callout: +100 Games */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: hudX, y: hudY }}
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="hidden md:flex items-center justify-center absolute right-0 top-28 z-20"
                >
                  <div className="relative flex items-center justify-center w-[137px] h-[85px]">
                    <img
                      src="./assets/hud-pattern-100games.svg"
                      alt=""
                      width={137}
                      height={85}
                      className="size-full rotate-180"
                    />
                    <span className="absolute text-[15px] font-medium text-[#3DDEED]">
                      +100 Games
                    </span>
                  </div>
                </motion.div>

                <img
                  src="./assets/hero-vr-user.png"
                  alt="Person wearing the HoloGaze virtual reality headset"
                  className="relative z-10 w-full h-auto object-contain select-none"
                />
              </motion.div>
            </div>

            {/* Bottom Hero Feature Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_EXPO }}
              className="w-full border-t border-white/15 pt-5 mt-2 flex flex-wrap items-center justify-center lg:justify-start gap-8 md:gap-12"
            >
              <div className="flex items-center gap-3.5 text-white/75">
                <img
                  src="./assets/icon-education.svg"
                  alt=""
                  width={30}
                  height={30}
                  className="size-[28px] shrink-0"
                />
                <span className="text-[16px] md:text-[18px] font-medium">
                  Enhanced Education
                </span>
              </div>
              <div className="flex items-center gap-3.5 text-white/75">
                <img
                  src="./assets/icon-training.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="size-[30px] shrink-0"
                />
                <span className="text-[16px] md:text-[18px] font-medium">
                  Training and Simulation
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
