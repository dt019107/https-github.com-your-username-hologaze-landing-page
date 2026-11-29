"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";

const FAQ_ITEMS = [
  {
    id: "types",
    question: "What are the different types of virtual headsets available?",
    answer:
      "Virtual headsets generally fall into three categories: standalone all-in-one headsets with built-in processors, PC-tethered headsets for maximum graphical fidelity, and console-connected VR systems designed for living room gaming.",
  },
  {
    id: "how-it-works",
    question: "How does a virtual headset work?",
    answer: [
      "Virtual headsets are equipped with various sensors to track the user's movements. These sensors can include accelerometers, gyroscopes, and sometimes external cameras or base stations. They constantly monitor the position and orientation of the headset and sometimes the user's hand controllers.",
      "The headset has one or two high-resolution displays, one for each eye, positioned in front of the user's eyes. These displays show stereoscopic 3D images, creating a sense of depth and immersion. Between the displays and the user's eyes, lenses help focus the images and adjust them for the user's field of view.",
    ],
  },
  {
    id: "pc-power",
    question: "Do I need a powerful computer to use a virtual headset?",
    answer:
      "Not necessarily. Standalone VR headsets run experiences natively without a PC. However, if you want to play high-end PCVR titles at ultra settings and 120Hz+ refresh rates, a modern GPU and CPU are recommended.",
  },
  {
    id: "applications",
    question: "What are the main applications of virtual headsets?",
    answer:
      "Beyond immersive gaming, virtual headsets are widely used for enhanced education, medical and flight training simulations, architectural visualization, virtual collaboration, and 3D creative design.",
  },
];

const EASE_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("how-it-works");

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-16 md:py-28"
    >
      <AmbientGlow color="purple" className="right-[-120px] top-12 h-[420px] w-[420px]" />

      <div className="relative z-10 mx-auto max-w-[928px] px-6 md:px-10">
        <motion.h2
          id="faq-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_EXPO }}
          className="text-center text-[clamp(2rem,3.5vw,3.5rem)] font-bold leading-[1.3] tracking-[-0.02em] text-white mb-12 md:mb-14"
        >
          F.A.Q.
        </motion.h2>

        <div className="flex flex-col gap-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_EXPO }}
                className={`rounded-[8px] transition-colors duration-200 ${
                  isOpen ? "bg-white/[0.10]" : "bg-white/[0.05] hover:bg-white/[0.07]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-7 md:px-10 md:py-8 text-left cursor-pointer"
                  >
                    <span className="text-[18px] md:text-[24px] font-bold leading-[1.3] tracking-[-0.02em] text-white">
                      {item.question}
                    </span>
                    <motion.svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className={`size-6 md:size-7 shrink-0 ${
                        isOpen ? "text-[#BD00FF]" : "text-white/80"
                      }`}
                    >
                      <path
                        d="M12 5V19M12 19L19 12M12 19L5 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.32, ease: EASE_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 md:px-10 md:pb-10 text-[16px] md:text-[18px] leading-[1.6] text-white/85 space-y-5">
                        {Array.isArray(item.answer) ? (
                          item.answer.map((para, i) => <p key={i}>{para}</p>)
                        ) : (
                          <p>{item.answer}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
