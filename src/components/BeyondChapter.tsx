"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";
import Reveal from "./Reveal";
import { RESUME_DRIVE_URL } from "../config/resume";

const INTERESTS = [
  { num: "01", label: "Backend Engineering" },
  { num: "02", label: "Software Architecture" },
  { num: "03", label: "Real-Time Systems" },
  { num: "04", label: "Applied Machine Learning" },
  { num: "05", label: "Generative AI" },
];

export default function BeyondChapter() {
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="chapter-05"
      className="spatial-section relative z-50 bg-transparent"
    >
      <div
        className="spatial-plane rounded-t-[28px] sm:rounded-t-[36px] bg-[#F5F1EA] text-[#141418] pt-16 sm:pt-24 border-t border-[#141418]/10 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* ================================================================ */}
          {/* 2. OPENING — BEYOND THE SCREEN                                   */}
          {/* ================================================================ */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#141418]/60 pb-6 mb-14 border-b border-[#141418]/12">
            <span>05 / The Final Chapter</span>
            <span className="text-[#8C5A64]">Beyond The Screen</span>
          </div>

          <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-24">
            <div className="lg:col-span-2">
              <span className="font-serif font-light text-6xl sm:text-7xl lg:text-[6.5rem] leading-none tracking-tighter text-[#8C5A64]/35 select-none block">
                05
              </span>
            </div>

            <div className="lg:col-span-10">
              <h2 className="font-serif font-light uppercase text-4xl sm:text-6xl lg:text-[5rem] leading-[0.88] tracking-[-0.02em] text-[#141418] mb-7">
                The Work Is
                <br />
                Only Part
                <br />
                <span className="italic text-[#8C5A64]">Of The Story.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#141418]/75 max-w-xl leading-relaxed">
                Behind every project is curiosity, experimentation, and the
                desire to understand how things work.
              </p>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 3. ABOUT ME                                                      */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#141418]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C5A64] block mb-3">
                  About Me
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase leading-[0.95] tracking-tight text-[#141418]">
                  A Little About The Person Behind The Work.
                </h3>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#141418]/85 leading-relaxed">
                <p>
                  I&apos;m Mitul, a Computer Science undergraduate at CHARUSAT
                  University.
                </p>
                <p>
                  I&apos;m interested in understanding how technology works
                  beneath the surface — from backend systems and software
                  architecture to machine learning and emerging AI technologies.
                </p>
                <p className="text-[#141418]/70">
                  I enjoy learning by building, experimenting with ideas, and
                  improving through challenging problems.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 4. WHAT INTERESTS ME                                             */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#141418]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C5A64] block mb-3">
                  What Interests Me
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase leading-[0.95] tracking-tight text-[#141418]">
                  Areas I Keep Exploring.
                </h3>
              </div>

              <div className="lg:col-span-7 border-t border-[#141418]/12 divide-y divide-[#141418]/12">
                {INTERESTS.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 flex items-baseline gap-5 group"
                  >
                    <span className="font-mono text-xs text-[#8C5A64]/80">
                      {item.num}
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-light text-[#141418] group-hover:translate-x-1 transition-transform duration-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 5. LET'S CONNECT & 6. RESUME DOWNLOAD                            */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#141418]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8C5A64] block mb-3">
                  Let&apos;s Connect
                </span>
                <h3 className="font-serif text-4xl sm:text-6xl font-light uppercase leading-[0.9] tracking-tight text-[#141418] mb-5">
                  Have Something
                  <br />
                  In Mind?
                </h3>
                <p className="text-sm sm:text-base text-[#141418]/75 max-w-md leading-relaxed mb-8">
                  Whether it&apos;s an interesting opportunity, a technical
                  conversation, or a project worth exploring, I&apos;d be glad
                  to connect.
                </p>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="mailto:mistry.mitul1@gmail.com"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141418] text-[#F5F1EA] font-mono text-xs uppercase tracking-wider font-medium hover:bg-[#8C5A64] transition-colors group"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={RESUME_DRIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#141418]/25 bg-white text-[#141418] font-mono text-xs uppercase tracking-wider font-medium hover:border-[#141418] transition-colors group"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 border-t border-[#141418]/12 divide-y divide-[#141418]/12">
                <a
                  href="mailto:mistry.mitul1@gmail.com"
                  className="py-5 flex items-center justify-between gap-4 group"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#141418]/50 block mb-1">
                      Email
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#141418] group-hover:text-[#8C5A64] transition-colors break-all">
                      mistry.mitul1@gmail.com
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#141418]/50 group-hover:text-[#8C5A64] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/mitul-mistry-560598284/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#141418]/50 block mb-1">
                      LinkedIn
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#141418] group-hover:text-[#8C5A64] transition-colors">
                      Mitul Mistry
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#141418]/50 group-hover:text-[#8C5A64] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="https://github.com/Mitul39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#141418]/50 block mb-1">
                      GitHub
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#141418] group-hover:text-[#8C5A64] transition-colors">
                      github.com/Mitul39
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#141418]/50 group-hover:text-[#8C5A64] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 7. FINAL CLOSING STATEMENT                                       */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-20 border-t border-[#141418]/12 text-center">
            <div className="w-12 h-[1px] bg-[#8C5A64] mx-auto mb-8" />
            <h3 className="font-serif font-light uppercase text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.9] tracking-[-0.02em] text-[#141418] mb-6">
              There&apos;s Always
              <br />
              A Next Thing
              <br />
              <span className="italic text-[#8C5A64]">To Figure Out.</span>
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#141418]/65">
              Still learning. Still experimenting. Still building what comes
              next.
            </p>
          </Reveal>
        </div>

        {/* ================================================================== */}
        {/* 8. FINAL FOOTER                                                    */}
        {/* ================================================================== */}
        <footer className="bg-[#060608] text-[#F5F1EA] py-12 border-t border-[#F5F1EA]/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
            <div>
              <p className="font-serif text-2xl text-[#F5F1EA] mb-1">
                MITUL MISTRY
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA]/55">
                COMPUTER SCIENCE · CHARUSAT · {currentYear}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F1EA]/70">
              <a
                href="#home"
                className="inline-flex items-center gap-1 text-[#D4A359] hover:text-[#F5F1EA] transition-colors"
              >
                <span>Back to Beginning</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/mitul-mistry-560598284/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F1EA] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Mitul39"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F1EA] transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:mistry.mitul1@gmail.com"
                className="hover:text-[#F5F1EA] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
