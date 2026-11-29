"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { HoloGazeLogo } from "@/components/ui/HoloGazeLogo";

const SOCIAL_LINKS = [
  { name: "Twitter", href: "#hero", icon: "./assets/icon-twitter.svg" },
  { name: "Instagram", href: "#hero", icon: "./assets/icon-instagram.svg" },
  { name: "Discord", href: "#hero", icon: "./assets/icon-discord.svg" },
  { name: "Facebook", href: "#hero", icon: "./assets/icon-facebook.svg" },
];

const MENU_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Catalog", href: "#games" },
  { label: "Features", href: "#features" },
  { label: "Creator Blog", href: "#creator" },
];

const COMPANY_LINKS = [
  { label: "Login", href: "#footer" },
  { label: "Sign Up", href: "#footer" },
  { label: "F.A.Q.", href: "#faq" },
  { label: "Products", href: "#games" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address (e.g. name@example.com).",
      });
      return;
    }
    setStatus({
      type: "success",
      message: `Subscribed ${trimmed} to HoloGaze insider releases.`,
    });
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="relative mt-20 overflow-hidden bg-gradient-to-b from-[#160A24]/90 via-[#10061B] to-[#090310]"
    >
      {/* Top luminous hairline border */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#3DDEED]/45 to-transparent"
      />

      {/* Subtle ambient depth glows */}
      <AmbientGlow color="purple" className="-left-32 bottom-0 h-[360px] w-[360px] opacity-60" />
      <AmbientGlow color="cyan" className="right-[-100px] top-10 h-[320px] w-[320px] opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1408px] px-6 md:px-10 pt-16 pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/10">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <HoloGazeLogo className="text-[22px]" />

            <p className="text-[15px] leading-[1.6] text-white/65 max-w-[34ch]">
              Precision-engineered spatial hardware and ultra-low latency optics built
              for the next dimension of reality.
            </p>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={`HoloGaze on ${social.name}`}
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex size-10 items-center justify-center rounded-[6px] border border-white/10 bg-white/[0.03] hover:border-[#3DDEED]/50 hover:bg-[#3DDEED]/10 transition-colors"
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="size-[18px] opacity-85"
                  />
                </motion.a>
              ))}
            </div>

            <div className="pt-1">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-white/45 mb-1">
                Concierge & Support
              </span>
              <a
                href="tel:+99419928786"
                className="text-[15px] font-medium text-white/85 hover:text-[#3DDEED] transition-colors"
              >
                (+994) 199-28-786
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 lg:pl-6">
            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">
                Menu
              </h3>
              <ul className="flex flex-col gap-3.5">
                {MENU_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[15px] text-white/75 hover:text-white transition-colors"
                    >
                      <span className="h-px w-0 bg-[#3DDEED] transition-all duration-200 group-hover:w-3" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50 mb-5">
                Company
              </h3>
              <ul className="flex flex-col gap-3.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-2 text-[15px] text-white/75 hover:text-white transition-colors"
                    >
                      <span className="h-px w-0 bg-[#BD00FF] transition-all duration-200 group-hover:w-3" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Elevated Glass Newsletter Card */}
          <div className="lg:col-span-4">
            <div className="rounded-[10px] border border-white/10 bg-white/[0.03] p-6 md:p-7 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <h3 className="text-[18px] font-bold text-white">
                Subscribe Our Newsletter
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-white/65">
                Receive early firmware drops, exclusive VR game bundles, and hardware
                announcements.
              </p>

              <form onSubmit={handleSubscribe} noValidate className="mt-5">
                <div className="flex flex-col sm:flex-row items-stretch rounded-[6px] border border-white/15 bg-[#0E0617]/70 focus-within:border-[#3DDEED]/70 overflow-hidden transition-colors">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status.type !== "idle") setStatus({ type: "idle", message: "" });
                    }}
                    placeholder="Enter your mail..."
                    aria-invalid={status.type === "error"}
                    aria-describedby={status.message ? "newsletter-feedback" : undefined}
                    className="flex-1 bg-transparent px-4 py-3.5 text-[15px] text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#3DDEED] hover:bg-[#5ae7f4] text-[#0F041C] font-bold text-[15px] px-6 py-3.5 transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </div>

                {status.message && (
                  <p
                    id="newsletter-feedback"
                    role={status.type === "error" ? "alert" : "status"}
                    className={`mt-2.5 text-[13px] ${
                      status.type === "error" ? "text-[#ff7b9c]" : "text-[#3DDEED]"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px] text-white/55">
          <p>© 2026 HoloGaze. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#footer" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#footer" className="hover:text-white transition-colors">
              Terms
            </a>
            <a
              href="#hero"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#3DDEED] transition-colors"
            >
              <span>Top</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19V5M12 5L5 12M12 5L19 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
