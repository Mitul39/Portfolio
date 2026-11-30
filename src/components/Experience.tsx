"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
  {
    title: "Machine Learning Research Intern",
    company: "AI Research Lab",
    location: "Remote",
    duration: "Jun 2025 – Present",
    description:
      "Leading development of a novel hybrid architecture combining YOLOv12 with Swin Transformers for satellite image classification. Achieved 18% accuracy improvement over baseline models.",
    achievements: [
      "Improved classification mAP from 79.6% → 94.2% on EuroSAT",
      "Reduced inference time by 35% through model optimization",
      "Published internal research paper on attention-based feature fusion",
    ],
    tech: ["PyTorch", "YOLO", "Swin-T", "Grad-CAM"],
    color: "#6C63FF",
  },
  {
    title: "Full-Stack Developer Intern",
    company: "Tech Startup",
    location: "Hybrid",
    duration: "Jan 2025 – May 2025",
    description:
      "Developed production-ready dashboards and APIs for data-driven applications. Built a predictive maintenance system that reduced unplanned downtime by 40%.",
    achievements: [
      "Built 3 production dashboards serving 500+ daily users",
      "Reduced API response times by 60% through caching and optimization",
      "Implemented CI/CD pipeline reducing deployment time by 70%",
    ],
    tech: ["React", "Next.js", "FastAPI", "PostgreSQL"],
    color: "#00D4AA",
  },
  {
    title: "Open Source Contributor",
    company: "Various Projects",
    location: "Remote",
    duration: "Sep 2024 – Dec 2024",
    description:
      "Active contributor to ML and web development open-source projects. Focused on improving documentation, fixing bugs, and adding new features.",
    achievements: [
      "15+ merged pull requests across 5 repositories",
      "Improved test coverage by 25% for a popular ML library",
      "Created beginner-friendly tutorials with 200+ GitHub stars",
    ],
    tech: ["Python", "TypeScript", "Git", "Docker"],
    color: "#FF6B9D",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-24 md:py-32" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            // Experience
          </span>
          <h2 className="section-heading mt-3">
            Where I&apos;ve{" "}
            <span className="gradient-text">Worked</span>
          </h2>
          <p className="section-subheading">
            Building real-world experience through internships, research, and
            open-source contributions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-primary/50 via-secondary/50 to-accent/50" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 20 }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                i % 2 === 0
                  ? "md:pr-[calc(50%+2rem)] md:text-right"
                  : "md:pl-[calc(50%+2rem)] pl-12"
              } pl-12 md:pl-0`}
            >
              {/* Timeline dot */}
              <div
                className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 border-4 z-10"
                style={{
                  borderColor: exp.color,
                  backgroundColor: "#0A0A1B",
                  boxShadow: `0 0 15px ${exp.color}40`,
                }}
              />

              {/* Card */}
              <div className="glass-card-hover rounded-2xl p-6 md:p-8">
                {/* Header */}
                <div
                  className={`flex flex-wrap items-center gap-2 mb-3 ${
                    i % 2 === 0 ? "md:justify-end" : ""
                  }`}
                >
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-full"
                    style={{
                      color: exp.color,
                      backgroundColor: `${exp.color}15`,
                      border: `1px solid ${exp.color}25`,
                    }}
                  >
                    <FiCalendar className="inline w-3 h-3 mr-1" />
                    {exp.duration}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <FiMapPin className="w-3 h-3" />
                    {exp.location}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold mb-1">
                  {exp.title}
                </h3>
                <p
                  className="text-sm font-medium mb-3 flex items-center gap-1.5"
                  style={{ color: exp.color }}
                >
                  <FiBriefcase className="w-3.5 h-3.5 inline" />
                  {exp.company}
                </p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Achievements with metrics */}
                <div
                  className={`space-y-2 mb-4 ${
                    i % 2 === 0 ? "md:text-left" : ""
                  }`}
                >
                  {exp.achievements.map((a) => (
                    <div
                      key={a}
                      className="flex items-start gap-2 text-xs text-gray-400"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: exp.color }}
                      />
                      {a}
                    </div>
                  ))}
                </div>

                {/* Tech */}
                <div
                  className={`flex flex-wrap gap-1.5 ${
                    i % 2 === 0 ? "md:justify-end" : ""
                  }`}
                >
                  {exp.tech.map((t) => (
                    <span key={t} className="tech-pill text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
