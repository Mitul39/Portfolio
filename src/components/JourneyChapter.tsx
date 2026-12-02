"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const ACHIEVEMENTS = [
  {
    index: "01",
    role: "Winner",
    title: "TechTonic Hackathon",
    note: "Competition win",
    accent: "text-[#D4A359] border-[#D4A359]/40",
  },
  {
    index: "02",
    role: "Selected",
    title: "Smart India Hackathon 2025",
    note: "Team selection · 2025",
    accent: "text-[#C8B6E2] border-[#C8B6E2]/40",
  },
  {
    index: "03",
    role: "Selected",
    title: "Smart Gujarat Hackathon 2024",
    note: "Team selection · 2024",
    accent: "text-[#D8A7B1] border-[#D8A7B1]/40",
  },
  {
    index: "04",
    role: "Organizer",
    title: "C-Quest Hackathon",
    note: "Event organization",
    accent: "text-[#F5F1EA] border-[#F5F1EA]/30",
  },
];

const CERTIFICATIONS = [
  {
    num: "01",
    title: "Design and Analysis of Algorithms",
    issuer: "NPTEL",
    url: "https://drive.google.com/file/d/1r1x2ggLQwr8iGvuD0_9Jw0dRiHcY2VCW/view",
  },
  {
    num: "02",
    title: "Data Structures and Algorithms",
    issuer: "NPTEL",
    url: "https://drive.google.com/file/d/1JZAhAif6zDadmotow5Z5MTv7vugxeCDc/view",
  },
  {
    num: "03",
    title: "Generative AI Foundations",
    issuer: "Amazon Web Services (AWS)",
    url: "https://drive.google.com/file/d/1Kdub_urGd0i0DaZ9tG9f7L4E146sC_tZ/view",
  },
];

const SKILL_INDEX = [
  {
    group: "PROGRAMMING",
    items: "Java · C++ · JavaScript · TypeScript · Python · SQL",
  },
  {
    group: "BACKEND & WEB",
    items: "Node.js · Express.js · Next.js · React · FastAPI · WebSockets",
  },
  {
    group: "DATABASES",
    items: "PostgreSQL · MySQL · MongoDB · Prisma",
  },
  {
    group: "AI & MACHINE LEARNING",
    items: "TensorFlow · Scikit-learn · CNN · BiLSTM · LLMs · RAG",
  },
  {
    group: "CORE COMPUTER SCIENCE",
    items: "Data Structures · Algorithms · OOP · DBMS",
  },
];

export default function JourneyChapter() {
  return (
    <section
      id="chapter-04"
      className="spatial-section relative z-40 bg-transparent"
    >
      <div
        className="spatial-plane bg-[#08080B] text-[#F5F1EA] pt-16 sm:pt-24 pb-28 border-t border-[#F5F1EA]/10 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* ================================================================ */}
          {/* 2. CHAPTER OPENING                                               */}
          {/* ================================================================ */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#F5F1EA]/60 pb-6 mb-12 border-b border-[#F5F1EA]/12">
            <span>04 / The Journey So Far</span>
            <span className="text-[#D4A359]">Personal Archive</span>
          </div>

          <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-20">
            <div className="lg:col-span-2">
              <span className="font-serif font-light text-6xl sm:text-7xl lg:text-[6.5rem] leading-none tracking-tighter text-[#D4A359]/35 select-none block">
                04
              </span>
            </div>

            <div className="lg:col-span-10">
              <h2 className="font-serif font-light uppercase text-4xl sm:text-6xl lg:text-[5rem] leading-[0.88] tracking-[-0.02em] text-[#F5F1EA] mb-6">
                Every Step
                <br />
                <span className="italic text-[#D8A7B1]">Leaves a Mark.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#F5F1EA]/75 max-w-xl leading-relaxed">
                A collection of experiences, challenges, and milestones that
                have shaped my journey in technology.
              </p>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 3. PROFESSIONAL EXPERIENCE — WHERE IT STARTED.                   */}
          {/* ================================================================ */}
          <div id="chapter-04-experience">
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A359] block mb-3">
                  Professional Experience
                </span>
                <h3 className="font-serif text-3xl sm:text-5xl font-light uppercase leading-[0.92] tracking-tight text-[#F5F1EA] mb-6">
                  Where It
                  <br />
                  Started.
                </h3>

                <div className="pt-4 border-t border-[#F5F1EA]/12">
                  <span className="font-serif text-3xl sm:text-4xl font-light text-[#C8B6E2] block">
                    May – June 2025
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F1EA]/50 mt-1 block">
                    Internship Period
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 border-l border-[#F5F1EA]/15 pl-6 sm:pl-8 space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D8A7B1] mb-1">
                    TECH ELECON PVT. LTD.
                  </p>
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F1EA]">
                    Data Science Intern
                  </h4>
                </div>

                <p className="text-sm sm:text-base text-[#F5F1EA]/80 leading-relaxed">
                  Worked on flight fare prediction using machine learning,
                  focusing on data cleaning, exploratory analysis, feature
                  engineering, and model evaluation.
                </p>

                <ul className="space-y-2.5 text-sm text-[#F5F1EA]/75">
                  <li className="flex gap-3">
                    <span className="font-mono text-[#D4A359]">01</span>
                    <span>Developed a flight fare prediction application.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[#D4A359]">02</span>
                    <span>
                      Explored and compared Random Forest, XGBoost, and MLP
                      Regressor approaches.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[#D4A359]">03</span>
                    <span>
                      Worked on data preprocessing and feature engineering.
                    </span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-[#F5F1EA]/10 font-mono text-xs text-[#F5F1EA]/65">
                  Python · Scikit-learn · Random Forest · Streamlit
                </div>
              </div>
            </div>
          </Reveal>
          </div>

          {/* ================================================================ */}
          {/* 4. EDUCATION — THE FOUNDATION.                                   */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8B6E2] block mb-3">
                  Education
                </span>
                <h3 className="font-serif text-3xl sm:text-5xl font-light uppercase leading-[0.92] tracking-tight text-[#F5F1EA]">
                  The
                  <br />
                  Foundation.
                </h3>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-12 gap-6 items-end border-t sm:border-t-0 pt-6 sm:pt-0 border-[#F5F1EA]/12">
                <div className="sm:col-span-8 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#D8A7B1]">
                    2023 – Present
                  </p>
                  <h4 className="font-serif text-2xl sm:text-3xl font-normal leading-tight text-[#F5F1EA]">
                    Charotar University of Science and Technology (CHARUSAT)
                  </h4>
                  <p className="text-sm sm:text-base text-[#F5F1EA]/75">
                    B.Tech — Computer Science and Engineering
                  </p>
                </div>

                <div className="sm:col-span-4 sm:text-right border-l sm:border-l-0 sm:border-t border-[#F5F1EA]/15 pl-4 sm:pl-0 sm:pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F1EA]/55 block">
                    CGPA
                  </span>
                  <span className="font-serif font-light text-5xl sm:text-6xl leading-none text-[#F5F1EA]">
                    8.80
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 5. HACKATHONS & ACHIEVEMENTS — BUILT BEYOND THE CLASSROOM.       */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="mb-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8A7B1] block mb-3">
                Hackathons &amp; Achievements
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl font-light uppercase leading-[0.92] tracking-tight text-[#F5F1EA]">
                Built Beyond the Classroom.
              </h3>
            </div>

            <div className="border-t border-[#F5F1EA]/12 divide-y divide-[#F5F1EA]/12">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline hover:bg-[#F5F1EA]/[0.03] px-2 -mx-2 transition-colors"
                >
                  <span className="sm:col-span-1 font-mono text-xs text-[#F5F1EA]/40">
                    {item.index}
                  </span>

                  <div className="sm:col-span-3">
                    <span
                      className={`inline-block font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${item.accent}`}
                    >
                      {item.role}
                    </span>
                  </div>

                  <h4 className="sm:col-span-5 font-serif text-xl sm:text-2xl font-normal text-[#F5F1EA]">
                    {item.title}
                  </h4>

                  <span className="sm:col-span-3 sm:text-right font-mono text-[11px] text-[#F5F1EA]/55">
                    {item.note}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 6. CERTIFICATIONS & CONTINUOUS LEARNING — ALWAYS IN PROGRESS.    */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A359] block mb-3">
                  Certifications &amp; Continuous Learning
                </span>
                <h3 className="font-serif text-3xl sm:text-5xl font-light uppercase leading-[0.92] tracking-tight text-[#F5F1EA]">
                  Always in
                  <br />
                  Progress.
                </h3>
              </div>

              <div className="lg:col-span-7 border-t border-[#F5F1EA]/12 divide-y divide-[#F5F1EA]/12">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F5F1EA]/[0.03] px-2 -mx-2 transition-colors group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#F5F1EA]/45 shrink-0">
                        {cert.num}
                      </span>
                      <div>
                        <span className="font-serif text-xl sm:text-2xl font-normal text-[#F5F1EA] group-hover:text-[#C8B6E2] transition-colors block">
                          {cert.title}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F1EA]/60 mt-1 block">
                          {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#D4A359] group-hover:text-[#F5F1EA] whitespace-nowrap shrink-0 pl-8 sm:pl-0 transition-colors">
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 7. SKILLS — A SHORT PERSONAL INDEX                               */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8B6E2] block mb-2">
                Technical Index
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-tight text-[#F5F1EA]">
                Tools &amp; Foundations
              </h3>
            </div>

            <div className="border-t border-[#F5F1EA]/12 divide-y divide-[#F5F1EA]/12">
              {SKILL_INDEX.map((row) => (
                <div
                  key={row.group}
                  className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A359]">
                    {row.group}
                  </span>
                  <span className="sm:col-span-8 text-sm text-[#F5F1EA]/85 leading-relaxed">
                    {row.items}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 7B. ADDITIONAL PROJECTS — MORE THINGS I'VE BUILT                 */}
          {/* ================================================================ */}
          <Reveal delay={40} className="py-16 border-t border-[#F5F1EA]/12">
            <div className="mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8A7B1] block mb-2">
                Additional Projects
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-tight text-[#F5F1EA]">
                More Things I&apos;ve Built.
              </h3>
            </div>

            <div className="border-t border-[#F5F1EA]/12 divide-y divide-[#F5F1EA]/12">
              {[
                {
                  index: "01",
                  title: "SkillPath — Personalized Skill Resource Recommender",
                  description:
                    "A full-stack web application that recommends personalized learning resources based on selected skills and proficiency levels, powered by a custom TF-IDF and cosine-similarity-based recommendation engine.",
                  tech: "React · Vite · Node.js · Express · MongoDB · Mongoose · TF-IDF · Cosine Similarity",
                  url: "https://github.com/Mitul39/SkillPath",
                },
                {
                  index: "02",
                  title: "My Hack X — Hackathon Event App",
                  description:
                    "A hackathon event management application built with Flutter and Firebase, featuring real-time notifications.",
                  tech: "Flutter · Firebase · Hackathon Event Management · Real-Time Notifications",
                  url: "https://github.com/Mitul39/My_Hack_X",
                },
              ].map((project) => (
                <div
                  key={project.title}
                  className="py-6 grid lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#F5F1EA]/40 shrink-0">
                      {project.index}
                    </span>
                    <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#F5F1EA]">
                      {project.title}
                    </h4>
                  </div>

                  <div className="lg:col-span-5 space-y-2">
                    <p className="text-sm text-[#F5F1EA]/75 leading-relaxed">
                      {project.description}
                    </p>
                    <p className="font-mono text-[11px] text-[#C8B6E2]/90">
                      {project.tech}
                    </p>
                  </div>

                  <div className="lg:col-span-2 lg:text-right">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#D4A359] hover:text-[#F5F1EA] transition-colors whitespace-nowrap"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ================================================================ */}
          {/* 8. CLOSING SECTION                                               */}
          {/* ================================================================ */}
          <Reveal delay={40} className="pt-16 border-t border-[#F5F1EA]/12">
            <div className="max-w-3xl mb-12">
              <h3 className="font-serif font-light uppercase text-4xl sm:text-6xl leading-[0.9] tracking-[-0.02em] text-[#F5F1EA] mb-5">
                Still Writing
                <br />
                <span className="italic text-[#C8B6E2]">The Next Chapter.</span>
              </h3>
              <p className="text-sm sm:text-base text-[#F5F1EA]/75 leading-relaxed">
                The journey continues with every problem explored, every system
                built, and every opportunity to learn.
              </p>
            </div>

            <div className="pt-6 border-t border-[#F5F1EA]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA]/60">
              <span>End of Chapter 04</span>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#work"
                  className="inline-flex items-center gap-1 text-[#F5F1EA] hover:text-[#D8A7B1] transition-colors"
                >
                  <span>Revisit Projects</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#home"
                  className="inline-flex items-center gap-1 text-[#F5F1EA] hover:text-[#C8B6E2] transition-colors"
                >
                  <span>Back to Intro</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
