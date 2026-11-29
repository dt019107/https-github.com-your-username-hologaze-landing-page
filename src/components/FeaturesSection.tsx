"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

const FEATURES = [
  "High-resolution OLED or LCD screens: Provide sharp and clear visuals.",
  "Refresh rate: Higher refresh rates reduce motion sickness and provide smoother motion.",
  "Inside-out tracking: Built-in sensors (cameras or other sensors) track movement seamlessly.",
  "Eye tracking: Monitors the movement of the user's eyes, allowing for more natural focus.",
  "Spatial 3D audio: Integrated directional acoustics create an immersive soundstage.",
  "Ergonomic comfort: Lightweight, balanced weight distribution for extended play sessions.",
];

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const headsetParallaxY = useTransform(smoothScroll, [0, 1], [54, -54]);
  const orbitParallaxY = useTransform(smoothScroll, [0, 1], [24, -24]);
  const orbitParallaxRotate = useTransform(smoothScroll, [0, 1], [-8, 8]);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-heading"
      className="relative py-16 md:py-28"
    >
      <AmbientGlow color="cyan" className="left-10 top-24 h-[380px] w-[380px]" />

      <div className="relative z-10 mx-auto max-w-[1408px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left: Levitating VR Headset + Orbital Ring */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="lg:col-span-6 relative flex items-center justify-center order-2 lg:order-1"
          >
            <div className="relative w-full max-w-[620px] flex items-center justify-center">
              <motion.img
                src="./assets/features-orbit.svg"
                alt=""
                aria-hidden="true"
                style={{ y: orbitParallaxY, rotate: orbitParallaxRotate }}
                className="pointer-events-none absolute inset-0 w-full h-auto opacity-85"
              />
              <motion.div style={{ y: headsetParallaxY }} className="relative z-10 w-[82%] max-w-[480px]">
                <motion.img
                  src="./assets/features-headset.png"
                  alt="HoloGaze VR headset angled product view"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(61,222,237,0.18)]"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Heading + Staggered 2x3 Feature Grid */}
          <div className="lg:col-span-6 flex flex-col gap-10 order-1 lg:order-2">
            <motion.h2
              id="features-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_EXPO }}
              className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.3] tracking-[-0.02em] text-white"
            >
              Our Virtual Headsets Shine with Unique Features!
            </motion.h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {FEATURES.map((feature, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_EXPO }}
                  className="flex items-start gap-4 group"
                >
                  <img
                    src="./assets/icon-star.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="mt-1 size-[22px] shrink-0 transition-transform duration-300 group-hover:rotate-45"
                  />
                  <p className="text-[16px] font-medium leading-[1.5] text-white/90">
                    {feature}
                  </p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
