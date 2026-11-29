"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { Button } from "@/components/ui/Button";

const AVATARS = [
  { src: "./assets/avatar-1.png", alt: "Community member 1" },
  { src: "./assets/avatar-2.png", alt: "Community member 2" },
  { src: "./assets/avatar-3.png", alt: "Community member 3" },
  { src: "./assets/avatar-4.png", alt: "Community member 4" },
  { src: "./assets/avatar-5.png", alt: "Community member 5" },
];

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CreatorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const tweetParallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={sectionRef}
      id="creator"
      aria-labelledby="creator-heading"
      className="relative py-16 md:py-28"
    >
      <AmbientGlow color="purple" className="right-10 top-12 h-[420px] w-[420px]" />

      <div className="relative z-10 mx-auto max-w-[1408px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-12">
          {/* Left: Creator Bio + CTA + Staggered Avatars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
            className="lg:col-span-5 flex flex-col items-start gap-8"
          >
            <h2
              id="creator-heading"
              className="text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.3] tracking-[-0.02em] text-white"
            >
              Jane Wilson,
              <br />
              Gaming Creator
            </h2>

            <p className="text-[16px] leading-[1.6] text-white/80 max-w-[54ch]">
              A virtual headset creator is an individual or company that specializes in
              designing and manufacturing virtual reality headsets, also known as VR
              headsets.
            </p>

            <a href="#faq">
              <Button variant="secondary" className="group">
                <span>Read my blog</span>
                <img
                  src="./assets/icon-arrow-forward-cyan.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Button>
            </a>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <div className="flex items-center -space-x-4">
                {AVATARS.map((avatar, idx) => (
                  <motion.img
                    key={idx}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={58}
                    height={58}
                    initial={{ opacity: 0, scale: 0.75 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.06, ease: EASE_EXPO }}
                    whileHover={{ y: -4, scale: 1.08, zIndex: 10 }}
                    className="relative size-[52px] md:size-[58px] object-cover drop-shadow-md"
                  />
                ))}
              </div>
              <span className="text-[20px] md:text-[24px] font-medium text-white">
                +258K Views
              </span>
            </div>
          </motion.div>

          {/* Right: Chamfered Creator Image + Scroll-Parallax Social Card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_EXPO }}
            className="lg:col-span-7 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[688px] pb-20 md:pb-24">
              <div className="relative p-[1.5px] bg-gradient-to-br from-[#BD00FF]/80 via-[#BD00FF]/20 to-[#BD00FF]/80 clip-chamfer-blog">
                <div className="relative overflow-hidden bg-[#140822] clip-chamfer-blog">
                  <img
                    src="./assets/blog-jane-wilson.png"
                    alt="Jane Wilson testing the HoloGaze VR headset in a neon-lit studio"
                    className="w-full h-[320px] sm:h-[420px] md:h-[500px] object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <motion.article
                style={{ y: tweetParallaxY }}
                aria-label="Social post by Jane Wilson"
                className="relative sm:absolute sm:-left-6 lg:-left-12 bottom-0 mt-[-48px] sm:mt-0 mx-auto sm:mx-0 w-[92%] sm:w-[414px] rounded-[8px] bg-white p-5 text-[#141619] shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="./assets/tweet-avatar.png"
                    alt="Jane Wilson profile picture"
                    width={55}
                    height={55}
                    className="size-[52px] rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-[16px] leading-tight text-[#141619]">
                      Jane Wilson
                    </p>
                    <p className="text-[15px] text-[#687684]">@jjwilson</p>
                  </div>
                </div>

                <p className="mt-4 text-[20px] md:text-[22px] font-light leading-[1.4] tracking-[-0.02em] text-[#141619]">
                  Virtual headsets of the future is live!
                </p>

                <p className="mt-4 text-[14px] md:text-[15px] text-[#687684]">
                  09:28 · 2/21/20 ·{" "}
                  <span className="text-[#4C9EEB]">Twitter Web App</span>
                </p>

                <div className="mt-3 pt-3 border-t border-[#CED5DC]/60 flex items-center gap-4 text-[15px] text-[#687684]">
                  <span>
                    <strong className="font-semibold text-[#141619]">24,5k</strong>{" "}
                    Retweets
                  </span>
                  <span>
                    <strong className="font-semibold text-[#141619]">104,21k</strong>{" "}
                    Likes
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-[#CED5DC]/60 flex items-center justify-center">
                  <img
                    src="./assets/tweet-actions.svg"
                    alt="Reply, Retweet, Like, and Share actions"
                    width={297}
                    height={18}
                    className="h-[18px] w-auto"
                  />
                </div>
              </motion.article>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
