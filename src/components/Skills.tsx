"use client";

import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const skillGroups = [
  {
    category: "Languages",
    items: ["Java", "C++", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    category: "Web & Backend",
    items: ["REST APIs", "Node.js", "Express.js", "FastAPI", "WebSockets"],
  },
  {
    category: "Frontend",
    items: ["Angular", "React", "Next.js"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM"],
  },
  {
    category: "Core CS",
    items: ["Data Structures", "Algorithms", "OOP", "DBMS"],
  },
  {
    category: "AI / ML",
    items: [
      "TensorFlow",
      "Scikit-learn",
      "CNN / BiLSTM",
      "LLMs",
      "RAG",
      "Embeddings",
      "LLaMA",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub"],
  },
];

const certifications = [
  {
    title: "Data Structures and Algorithms",
    issuer: "NPTEL",
    url: "https://drive.google.com/file/d/1JZAhAif6zDadmotow5Z5MTv7vugxeCDc/view?usp=drive_link",
  },
  {
    title: "Design and Analysis of Algorithms",
    issuer: "NPTEL",
    url: "https://drive.google.com/file/d/1r1x2ggLQwr8iGvuD0_9Jw0dRiHcY2VCW/view?usp=drive_link",
  },
  {
    title: "AWS Generative AI Foundations",
    issuer: "AWS",
    url: "https://drive.google.com/file/d/1Kdub_urGd0i0DaZ9tG9f7L4E146sC_tZ/view?usp=drive_link",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 lg:py-28 border-b border-border bg-canvas"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Expressive Section Header */}
        <Reveal className="flex items-end gap-5 pb-8 mb-14 border-b border-border">
          <span className="section-numeral">03</span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-1">
              Technical Capabilities &amp; Credentials
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
              Skills &amp; Certifications
            </h2>
          </div>
        </Reveal>

        <Reveal className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Open Technical Specification Table (No Box Clutter) */}
          <div className="lg:col-span-7 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle mb-4">
              Technical Stack Specification
            </p>
            <div className="border-t border-border divide-y divide-border">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-4 font-mono text-xs text-fg-muted uppercase tracking-wider">
                    {group.category}
                  </span>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded text-xs font-medium bg-surface border border-border text-fg hover:border-border-strong transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications Ledger */}
          <div className="lg:col-span-5 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle mb-4">
              Verified Certifications
            </p>
            <div className="border-t border-b border-border divide-y divide-border">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4.5 py-4 flex items-center justify-between gap-4 hover:bg-surface/60 px-2 -mx-2 rounded transition-colors group"
                >
                  <div>
                    <p className="text-sm font-medium text-fg group-hover:text-accent transition-colors">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-fg-muted mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>

            <p className="mt-4 font-mono text-[11px] text-fg-subtle">
              Links open verified credential documents.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
