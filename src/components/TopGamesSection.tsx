"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Button } from "@/components/ui/Button";

const GAMES = [
  {
    id: "horizon",
    title: "Horizon : Call of the mountain",
    image: "./assets/game-horizon.png",
  },
  {
    id: "alyx",
    title: "Half - Life : ALYX",
    image: "./assets/game-alyx.png",
  },
  {
    id: "fight-night",
    title: "Fight Night Champion",
    image: "./assets/game-fight-night.png",
  },
  {
    id: "cod",
    title: "Call of Duty : Cold War",
    image: "./assets/game-cod.png",
  },
];

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TopGamesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("alyx");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const oddCardY = useTransform(smoothScroll, [0, 1], [24, -24]);
  const evenCardY = useTransform(smoothScroll, [0, 1], [-16, 16]);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(480, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="games"
      aria-labelledby="games-heading"
      className="relative py-16 md:py-28"
    >
      <AmbientGlow color="cyan" className="left-1/3 top-40 h-[320px] w-[420px]" />

      <div className="relative z-10 mx-auto max-w-[1408px] px-6 md:px-10">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-16">
            <h2
              id="games-heading"
              className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.3] tracking-[-0.02em] text-white"
            >
              Top Games
            </h2>
            <p className="text-[16px] leading-[1.5] text-white/80 max-w-[341px]">
              If you buy 2 video games, you will receive 1 video game for free, along
              with a <span className="text-[#3DDEED] font-medium">50%</span> discount.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="slider"
              aria-label="Scroll to previous games"
              onClick={() => scrollTrack("prev")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19 12H5M5 12L12 19M5 12L12 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <Button
              variant="slider"
              aria-label="Scroll to next games"
              onClick={() => scrollTrack("next")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>
        </motion.div>

        {/* Horizontal Card Track */}
        <div
          ref={trackRef}
          role="region"
          aria-label="Top VR games carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollTrack("next");
            if (e.key === "ArrowLeft") scrollTrack("prev");
          }}
          className="flex gap-8 md:gap-12 overflow-x-auto pt-3 pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GAMES.map((game, idx) => {
            const isActive = activeId === game.id;
            return (
              <motion.article
                key={game.id}
                style={{ y: idx % 2 === 0 ? oddCardY : evenCardY }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EXPO }}
                whileHover={{ y: -8 }}
                className="group shrink-0 w-[260px] sm:w-[340px] lg:w-[410px] snap-start"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(game.id)}
                  onMouseEnter={() => setActiveId(game.id)}
                  className="w-full text-left cursor-pointer focus-visible:outline-none"
                >
                  <div
                    className={`relative p-[1.5px] clip-chamfer-tr transition-colors duration-300 ${
                      isActive
                        ? "bg-[#BD00FF] shadow-[0_0_28px_rgba(189,0,255,0.28)]"
                        : "bg-white/15 group-hover:bg-[#BD00FF]"
                    }`}
                  >
                    <div className="relative aspect-[448/461] overflow-hidden bg-[#140822] clip-chamfer-tr">
                      <img
                        src={game.image}
                        alt={game.title}
                        className={`size-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          isActive ? "opacity-85" : "opacity-100"
                        }`}
                      />
                    </div>
                  </div>
                  <h3
                    className={`mt-5 text-[20px] md:text-[28px] font-bold leading-[1.3] tracking-[-0.02em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#BD00FF]"
                        : "text-white group-hover:text-[#BD00FF]"
                    }`}
                  >
                    {game.title}
                  </h3>
                  {isActive && (
                    <motion.div
                      layoutId="activeGameBar"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="mt-2 h-[2px] w-16 bg-gradient-to-r from-[#BD00FF] to-[#3DDEED]"
                    />
                  )}
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
