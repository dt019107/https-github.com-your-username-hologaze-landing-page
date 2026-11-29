"use client";

import React, { useEffect, useState } from "react";
import { HoloGazeLogo } from "@/components/ui/HoloGazeLogo";

const NAV_LINKS = [
  { label: "Home", href: "#hero", active: true },
  { label: "Catalog", href: "#games", active: false },
  { label: "Contact", href: "#footer", active: false },
  { label: "Features", href: "#features", active: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchNotice, setSearchNotice] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchNotice("Enter a game or headset keyword to search.");
      return;
    }
    setSearchNotice(`Showing results for "${trimmed}" in Top Games.`);
    const gamesEl = document.getElementById("games");
    gamesEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative z-40 w-full pt-6 md:pt-10 pb-4">
      <div className="mx-auto flex max-w-[1408px] items-center justify-between px-6 md:px-10">
        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex size-10 items-center justify-center rounded-[4px] text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {mobileOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        {/* Desktop primary nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-start gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative pb-2 text-[16px] transition-colors ${
                link.active
                  ? "text-white font-medium after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#3DDEED]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Brand logo */}
        <HoloGazeLogo className="md:absolute md:left-1/2 md:-translate-x-1/2" />

        {/* Right: search bar + shopping bag */}
        <div className="flex items-center gap-4 md:gap-8">
          <form
            onSubmit={handleSearch}
            role="search"
            className="hidden lg:flex items-center gap-3 w-[336px] h-[46px] rounded-[4px] bg-white/[0.05] border border-white/[0.06] focus-within:border-[#3DDEED]/60 px-6 transition-colors"
          >
            <label htmlFor="header-search" className="sr-only">
              Search games and products
            </label>
            <input
              id="header-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (searchNotice) setSearchNotice(null);
              }}
              placeholder="Search games & products.."
              className="w-full bg-transparent text-[16px] text-white placeholder:text-[#7B678A] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <img
                src="./assets/icon-search.svg"
                alt=""
                width={22}
                height={22}
                className="size-[22px]"
              />
            </button>
          </form>

          <a
            href="#games"
            aria-label="Search games"
            className="lg:hidden inline-flex size-9 items-center justify-center rounded-[4px] hover:bg-white/10 transition-colors"
          >
            <img src="./assets/icon-search.svg" alt="" width={22} height={22} className="size-[22px]" />
          </a>

          <button
            type="button"
            aria-label="Shopping bag"
            className="relative inline-flex size-9 items-center justify-center rounded-[4px] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <img src="./assets/icon-bag.svg" alt="" width={22} height={22} className="size-[22px]" />
          </button>
        </div>
      </div>

      {/* Live search feedback */}
      {searchNotice && (
        <div className="mx-auto max-w-[1408px] px-6 md:px-10 mt-2 flex justify-end">
          <p role="status" aria-live="polite" className="text-[13px] text-[#3DDEED]">
            {searchNotice}
          </p>
        </div>
      )}

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden mx-6 mt-4 rounded-[8px] border border-white/10 bg-[#20112D]/95 backdrop-blur-md p-6 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-[16px] py-1.5 ${
                link.active ? "text-[#3DDEED] font-medium" : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
