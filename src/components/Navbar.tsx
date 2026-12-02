"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { RESUME_DRIVE_URL } from "../config/resume";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#060608]/95 border-b border-[#F5F1EA]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className={`font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#F5F1EA] hover:text-[#C8B6E2] transition-opacity duration-200 ${
            scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-hidden={!scrolled}
        >
          Mitul Mistry
        </a>

        <nav className="flex items-center gap-3 sm:gap-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#F5F1EA]/75 overflow-x-auto no-scrollbar">
          <a
            href="#work"
            className="hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
          >
            01 DevMirror
          </a>
          <a
            href="#chapter-02"
            className="hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
          >
            02 C-MAPSS
          </a>
          <a
            href="#chapter-03"
            className="hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
          >
            03 SmartCom
          </a>
          <a
            href="#chapter-04"
            className="hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
          >
            04 — Journey
          </a>
          <a
            href="#chapter-05"
            className="hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
          >
            05 — Beyond
          </a>
          <a
            href={RESUME_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#D8A7B1] transition-colors whitespace-nowrap"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
