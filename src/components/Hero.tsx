"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { RESUME_DRIVE_URL } from "../config/resume";

const HeroArtifactStage = dynamic(
  () => import("./three/HeroArtifactStage"),
  { ssr: false }
);

export default function Hero() {
  return (
    <section
      id="home"
      className="spatial-section relative h-[115vh] bg-[#060608] text-[#F5F1EA]"
    >
      <div
        className="spatial-plane sticky top-0 h-screen flex flex-col justify-between overflow-hidden pt-24 pb-10 sm:pb-12 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Restrained Atmospheric Lighting */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 45%, rgba(200, 182, 226, 0.08) 0%, rgba(212, 163, 89, 0.04) 45%, transparent 75%)",
          }}
        />

        {/* 3D Dimensional Project Artifacts Field */}
        <HeroArtifactStage />

        {/* Top Editorial Colontitle (No duplicate name) */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#F5F1EA]/60">
          <span>B.Tech CSE · CGPA 8.80</span>
          <span>Nadiad, India</span>
        </div>

        {/* Central Monumental Display Typography */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center my-auto py-12 pointer-events-none">
          <div className="mb-7">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[0.06em] uppercase text-[#F5F1EA] mb-1.5">
              Mitul Mistry
            </p>
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D8A7B1]">
              COMPUTER SCIENCE · CHARUSAT
            </p>
          </div>

          <h1 className="font-serif font-light uppercase text-[3.25rem] sm:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-[-0.02em] text-[#F5F1EA] mb-7">
            Beyond The
            <br />
            <span className="italic text-[#C8B6E2]">Obvious.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#F5F1EA]/80 max-w-xl mx-auto leading-relaxed mb-5">
            A curious mind, a technical foundation, and an instinct to explore
            what comes next.
          </p>

          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A359] mb-9">
            BACKEND ENGINEERING · SOFTWARE DEVELOPMENT · REAL-TIME SYSTEMS · APPLIED ML
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pointer-events-auto">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5F1EA] text-[#141418] text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#D8A7B1] transition-colors"
            >
              <span>Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <a
              href={RESUME_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#F5F1EA]/25 bg-[#060608]/70 text-[#F5F1EA] text-xs font-mono uppercase tracking-wider hover:border-[#C8B6E2] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Resume</span>
            </a>

            <a
              href="https://github.com/Mitul39"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#F5F1EA]/70 hover:text-[#F5F1EA] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.linkedin.com/in/mitul-mistry-560598284/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono uppercase tracking-wider text-[#F5F1EA]/70 hover:text-[#F5F1EA] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Scroll Anchor */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#F5F1EA]/50">
          <span>Nadiad, India</span>
          <span>Scroll to Chapter 01 ↓</span>
        </div>
      </div>
    </section>
  );
}
