"use client";

import { useState } from "react";
import { BookOpen, FileText, ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const METHODOLOGY_STAGES = [
  {
    step: "01",
    title: "Student Response Text",
    summary:
      "Unstructured written explanations and mathematical reasoning collected as raw text.",
    visualLabel: "Raw Text Input",
    visualNote:
      "Unstructured language capturing how a student approached a math problem.",
  },
  {
    step: "02",
    title: "Text Preprocessing",
    summary:
      "Cleaning and normalizing raw response text into consistent, analyzable tokens.",
    visualLabel: "Normalized Tokens",
    visualNote: "Standardizes text formatting prior to numerical representation.",
  },
  {
    step: "03",
    title: "TF-IDF Feature Extraction",
    summary:
      "Converts preprocessed text into weighted numerical vectors reflecting term importance.",
    visualLabel: "Numerical Feature Matrix",
    visualNote: "Transforms language patterns into structured tabular features.",
  },
  {
    step: "04",
    title: "LightGBM",
    summary:
      "Gradient-boosted decision tree model trained on the structured TF-IDF feature matrix.",
    visualLabel: "Tree-Based Classification",
    visualNote:
      "Identifies predictive patterns across weighted linguistic features.",
  },
  {
    step: "05",
    title: "Model Evaluation",
    summary:
      "Assesses classification performance systematically via cross-validation.",
    visualLabel: "Cross-Validation",
    visualNote: "Reported result: 83.3% cross-validation accuracy.",
  },
];

const CONCEPTUAL_TOKENS = [
  { token: "denominator", weight: 0.86 },
  { token: "multiply", weight: 0.72 },
  { token: "fraction", weight: 0.68 },
  { token: "negative", weight: 0.54 },
  { token: "simplify", weight: 0.41 },
];

export default function ResearchChapter() {
  const [activeStage, setActiveStage] = useState<number>(2);
  const [hoveredToken, setHoveredToken] = useState<string | null>(null);

  return (
    <section
      id="chapter-03"
      className="spatial-section relative z-30 bg-transparent"
    >
      <div
        className="spatial-plane rounded-t-[28px] sm:rounded-t-[36px] bg-[#FAF6F0] text-[#181615] pt-16 sm:pt-24 pb-28 border-t border-[#181615]/10 will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          backgroundImage:
            "linear-gradient(to right, rgba(24, 22, 21, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 22, 21, 0.035) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* ================================================================ */}
          {/* 3. CHAPTER OPENING — RESEARCH REVEAL                             */}
          {/* ================================================================ */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#181615]/65 pb-6 mb-12 border-b border-[#181615]/15">
            <span>03 / Research Publication</span>
            <span className="text-[#B84A39] font-medium">
              SmartCom 2025 · Pune
            </span>
          </div>

          <Reveal className="relative mb-20">
            {/* Subtle Abstract Mathematical / Coordinate Background */}
            <svg
              viewBox="0 0 600 220"
              className="hidden md:block absolute right-0 top-0 w-[460px] h-auto opacity-[0.09] pointer-events-none select-none"
              aria-hidden="true"
            >
              <line x1="20" y1="190" x2="580" y2="190" stroke="#181615" strokeWidth="1.5" />
              <line x1="60" y1="20" x2="60" y2="210" stroke="#181615" strokeWidth="1.5" />
              <path
                d="M 60 170 Q 190 40 320 120 T 560 45"
                fill="none"
                stroke="#B84A39"
                strokeWidth="2"
              />
              <circle cx="190" cy="95" r="4" fill="#B84A39" />
              <circle cx="320" cy="120" r="4" fill="#181615" />
              <circle cx="450" cy="82" r="4" fill="#B84A39" />
            </svg>

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-2">
                <span className="font-serif font-light text-6xl sm:text-7xl lg:text-[6.5rem] leading-none tracking-tighter text-[#B84A39]/30 select-none block">
                  03
                </span>
              </div>

              <div className="lg:col-span-10">
                <h2 className="font-serif font-light uppercase text-4xl sm:text-6xl lg:text-[5rem] leading-[0.88] tracking-[-0.02em] text-[#181615] mb-5">
                  Demystifying
                  <br />
                  <span className="italic text-[#B84A39]">Misconceptions.</span>
                </h2>

                <p className="font-serif text-xl sm:text-2xl text-[#181615]/85 mb-4">
                  Charting Student Math Misconceptions
                </p>

                <p className="text-sm sm:text-base text-[#181615]/75 max-w-2xl leading-relaxed">
                  An exploration of how machine learning and natural language
                  processing can help identify patterns in students&apos;
                  mathematical misconceptions.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 4. THE RESEARCH PROBLEM                                          */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-14 border-t border-[#181615]/15">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B84A39] block mb-3">
                  Research Motivation
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase leading-[0.95] tracking-tight text-[#181615] mb-5">
                  The Problem Behind the Answer.
                </h3>
                <p className="text-sm text-[#181615]/75 leading-relaxed">
                  Incorrect answers alone rarely explain{" "}
                  <em>why</em> a student struggled. Written explanations contain
                  linguistic cues about underlying reasoning and recurring
                  conceptual misunderstandings.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {/* Core Research Question Callout */}
                <div className="p-6 bg-white border-l-2 border-[#B84A39] border-t border-r border-b border-[#181615]/12">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B84A39] block mb-2">
                    Core Research Question
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-[#181615] leading-snug">
                    &ldquo;How can patterns in students&apos; mathematical
                    responses be analyzed to better understand
                    misconceptions?&rdquo;
                  </p>
                </div>

                {/* Visual Progression: Raw Text -> Structured Features -> Classification */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#181615]/55 mb-2">
                    <span>Conceptual Transformation</span>
                    <span>Illustrative Example</span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-4 bg-white border border-[#181615]/12">
                      <span className="font-mono text-[10px] text-[#B84A39] block mb-1">
                        01 / Raw Text
                      </span>
                      <p className="font-medium text-[#181615] mb-1">
                        Student Response
                      </p>
                      <p className="text-[#181615]/65">
                        Unstructured mathematical explanation in natural
                        language.
                      </p>
                    </div>
                    <div className="p-4 bg-white border border-[#181615]/12">
                      <span className="font-mono text-[10px] text-[#2E5266] block mb-1">
                        02 / Language Features
                      </span>
                      <p className="font-medium text-[#181615] mb-1">
                        TF-IDF Vectors
                      </p>
                      <p className="text-[#181615]/65">
                        Term-weighted numerical representation of reasoning
                        patterns.
                      </p>
                    </div>
                    <div className="p-4 bg-white border border-[#181615]/12">
                      <span className="font-mono text-[10px] text-[#181615] block mb-1">
                        03 / Interpretation
                      </span>
                      <p className="font-medium text-[#181615] mb-1">
                        Misconception Class
                      </p>
                      <p className="text-[#181615]/65">
                        Systematic classification via LightGBM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 5. METHODOLOGY — FROM LANGUAGE TO MODEL                          */}
          {/* ================================================================ */}
          <Reveal delay={60} className="py-14 border-t border-[#181615]/15">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B84A39] block mb-2">
                  Methodology
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-tight text-[#181615]">
                  From Language to Model
                </h3>
              </div>
              <span className="font-mono text-[11px] text-[#181615]/55">
                Select a stage to inspect the pipeline
              </span>
            </div>

            {/* Interactive 5-Stage Pipeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
              {METHODOLOGY_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    onClick={() => setActiveStage(idx)}
                    className={`p-4 text-left border transition-all duration-200 ${
                      isActive
                        ? "bg-[#181615] text-[#FAF6F0] border-[#181615]"
                        : "bg-white text-[#181615] border-[#181615]/15 hover:border-[#B84A39]"
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] mb-2">
                      <span
                        className={isActive ? "text-[#D8A7B1]" : "text-[#B84A39]"}
                      >
                        STAGE {stage.step}
                      </span>
                      <ArrowRight className="w-3 h-3 opacity-60" />
                    </div>
                    <p className="font-serif text-lg font-medium leading-snug mb-2">
                      {stage.title}
                    </p>
                    <p
                      className={`text-xs leading-relaxed ${
                        isActive ? "text-[#FAF6F0]/75" : "text-[#181615]/70"
                      }`}
                    >
                      {stage.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector */}
            <div className="p-5 bg-white border border-[#181615]/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B84A39] block mb-1">
                  Active Stage · {METHODOLOGY_STAGES[activeStage].visualLabel}
                </span>
                <p className="text-sm text-[#181615]">
                  {METHODOLOGY_STAGES[activeStage].visualNote}
                </p>
              </div>
              <span className="font-mono text-xs text-[#181615]/55">
                {METHODOLOGY_STAGES[activeStage].step} / 05
              </span>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 6. MODEL & DATA VISUALIZATION                                    */}
          {/* ================================================================ */}
          <Reveal delay={60} className="py-14 border-t border-[#181615]/15">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B84A39] block mb-2">
                  Model &amp; Representation
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-tight text-[#181615] mb-4">
                  TF-IDF &amp; LightGBM
                </h3>
                <p className="text-sm text-[#181615]/75 leading-relaxed mb-4">
                  <strong>TF-IDF</strong> converts student explanations into a
                  weighted numerical matrix where distinctive mathematical terms
                  receive higher emphasis than common filler words.
                </p>
                <p className="text-sm text-[#181615]/75 leading-relaxed">
                  <strong>LightGBM</strong> processes these structured features
                  through gradient-boosted decision trees, evaluating
                  interactions across terms to classify misconception patterns
                  under cross-validation.
                </p>
              </div>

              <div className="lg:col-span-7 bg-white border border-[#181615]/15 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#181615]/10">
                  <span className="font-mono text-xs font-medium text-[#181615]">
                    TF-IDF Token Weighting → LightGBM Tree Splits
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#FAF6F0] border border-[#181615]/15 text-[#B84A39]">
                    Conceptual Illustration
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  {CONCEPTUAL_TOKENS.map((item) => (
                    <div
                      key={item.token}
                      onMouseEnter={() => setHoveredToken(item.token)}
                      onMouseLeave={() => setHoveredToken(null)}
                      className="grid grid-cols-12 gap-3 items-center font-mono text-xs"
                    >
                      <span className="col-span-4 sm:col-span-3 text-[#181615] truncate">
                        &ldquo;{item.token}&rdquo;
                      </span>
                      <div className="col-span-6 sm:col-span-7 h-2 bg-[#FAF6F0] border border-[#181615]/10 overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{
                            width: `${Math.round(item.weight * 100)}%`,
                            backgroundColor:
                              hoveredToken === item.token ? "#B84A39" : "#2E5266",
                          }}
                        />
                      </div>
                      <span className="col-span-2 text-right text-[11px] text-[#181615]/60">
                        {item.weight.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="font-mono text-[11px] text-[#181615]/55 pt-3 border-t border-[#181615]/10">
                  Illustrative representation of how TF-IDF term weights feed
                  into LightGBM splits; values above do not represent raw
                  experimental weights.
                </p>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 7. RESULTS — MAKE THE METRIC MATTER                              */}
          {/* ================================================================ */}
          <Reveal delay={60} className="py-16 border-t border-[#181615]/15">
            <div className="bg-[#181615] text-[#FAF6F0] p-8 sm:p-12 lg:p-14 border border-[#181615]">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8A7B1] block mb-3">
                    Documented Evaluation Result
                  </span>
                  <div className="font-serif font-light text-6xl sm:text-8xl lg:text-[7.5rem] leading-none tracking-tight text-[#FAF6F0]">
                    83.3%
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D4A359]">
                    Cross-Validation Accuracy
                  </p>
                  <p className="text-sm sm:text-base text-[#FAF6F0]/80 leading-relaxed">
                    Achieved using TF-IDF features with a LightGBM-based machine
                    learning approach.
                  </p>

                  {/* Restrained Proportion Bar */}
                  <div className="pt-2">
                    <div className="h-2 w-full bg-[#FAF6F0]/15 overflow-hidden">
                      <div
                        className="h-full bg-[#D8A7B1]"
                        style={{ width: "83.3%" }}
                      />
                    </div>
                    <div className="flex justify-between font-mono text-[10px] text-[#FAF6F0]/55 mt-1.5">
                      <span>0%</span>
                      <span>83.3% Cross-Validation</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 8. PUBLICATION & PRESENTATION RECORDS                            */}
          {/* ================================================================ */}
          <Reveal delay={60} className="py-14 border-t border-[#181615]/15">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B84A39] block mb-2">
                  Conference &amp; Showcase Records
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-tight text-[#181615] mb-4">
                  Publication &amp; Presentations
                </h3>
                <p className="text-sm text-[#181615]/75 leading-relaxed mb-6">
                  Presented at SmartCom 2025 in Pune and showcased at INNOTECH
                  2.0, documenting the application of TF-IDF feature extraction
                  and LightGBM classification to mathematical misconception
                  analysis.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://drive.google.com/file/d/1420_sQVPJ_m1DyvH1V7qvBL-dEBOiPmw/view?usp=drivesdk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#181615] text-[#FAF6F0] font-mono text-xs uppercase tracking-wider hover:bg-[#B84A39] transition-colors"
                  >
                    <span>View Research Paper</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="https://drive.google.com/file/d/1XBInuo-ojRKyNEINFZP-uCiUuJhqKM25/view?usp=drivesdk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#181615]/25 bg-white text-[#181615] font-mono text-xs uppercase tracking-wider hover:border-[#B84A39] hover:text-[#B84A39] transition-colors"
                  >
                    <span>View Research Poster</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="https://github.com/Mitul39/Demystifying-misconception"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#181615]/25 bg-white text-[#181615] font-mono text-xs uppercase tracking-wider hover:border-[#B84A39] hover:text-[#B84A39] transition-colors"
                  >
                    <span>View Research Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Typographic Publication Folio + Additional Presentation Record */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white border border-[#181615]/20 p-7 sm:p-9 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#181615]/15 font-mono text-[11px] uppercase tracking-wider text-[#181615]/60">
                    <span className="inline-flex items-center gap-1.5 text-[#B84A39]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Research Paper</span>
                    </span>
                    <span>SmartCom 2025 · Pune</span>
                  </div>

                  <h4 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#181615] mb-6">
                    Demystifying Misconceptions: Charting Student Math
                    Misconceptions
                  </h4>

                  <div className="border-t border-[#181615]/12 divide-y divide-[#181615]/10 text-xs">
                    <div className="py-3 grid sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-4 font-mono uppercase tracking-wider text-[#181615]/55">
                        Presentation
                      </span>
                      <span className="sm:col-span-8 font-medium text-[#181615]">
                        SmartCom 2025, Pune
                      </span>
                    </div>
                    <div className="py-3 grid sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-4 font-mono uppercase tracking-wider text-[#181615]/55">
                        Domain
                      </span>
                      <span className="sm:col-span-8 text-[#181615]">
                        Machine Learning · Natural Language Processing ·
                        Educational Data Analysis
                      </span>
                    </div>
                    <div className="py-3 grid sm:grid-cols-12 gap-2">
                      <span className="sm:col-span-4 font-mono uppercase tracking-wider text-[#181615]/55">
                        Technologies
                      </span>
                      <span className="sm:col-span-8 font-mono text-[#181615]">
                        Python · LightGBM · NLP · TF-IDF
                      </span>
                    </div>
                  </div>
                </div>

                {/* Additional Presentation Record — INNOTECH 2.0 */}
                <div className="bg-white border border-[#181615]/20 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#181615]/12 font-mono text-[11px] uppercase tracking-wider text-[#181615]/60">
                    <span className="text-[#B84A39] font-medium">
                      Presentation
                    </span>
                    <span>Additional Showcase of This Research</span>
                  </div>

                  <h4 className="font-serif text-2xl font-normal text-[#181615] mb-2">
                    INNOTECH 2.0
                  </h4>
                  <p className="text-sm text-[#181615]/80 leading-relaxed mb-2">
                    U &amp; P U. Patel Department of Computer Engineering
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#181615]/60">
                    CSPIT · CHARUSAT
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 10. RESEARCH TAKEAWAY & CHAPTER END                              */}
          {/* ================================================================ */}
          <Reveal delay={60} className="pt-14 border-t border-[#181615]/15">
            <div className="max-w-3xl mb-14">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B84A39] mb-3">
                <FileText className="w-3.5 h-3.5" />
                <span>Closing Note</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-5xl font-light uppercase tracking-tight text-[#181615] mb-4">
                Understanding the Pattern.
              </h3>
              <p className="text-base sm:text-lg text-[#181615]/80 leading-relaxed">
                Machine learning offers a way to examine patterns in student
                responses, turning unstructured language into features that can
                be analyzed systematically.
              </p>
            </div>

            <div className="pt-6 border-t border-[#181615]/15 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#181615]/60">
              <span>End of Chapter 03 · SmartCom 2025</span>
              <a
                href="#chapter-04"
                className="text-[#B84A39] hover:text-[#181615] transition-colors"
              >
                Continue to Chapter 04 — The Journey So Far ↓
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
