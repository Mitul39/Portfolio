"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiZap, FiCode, FiTrendingUp } from "react-icons/fi";

const currentProjects = [
  {
    title: "AI-Powered Code Generator",
    description:
      "Building an intelligent code generation system using fine-tuned LLMs that understands project context and generates production-quality code with tests.",
    icon: FiCode,
    progress: 65,
    tech: ["Python", "Transformers", "LangChain", "FastAPI"],
    status: "In Development",
    color: "#6C63FF",
  },
  {
    title: "Multi-Agent Workflow System",
    description:
      "Designing an autonomous multi-agent system where specialized AI agents collaborate to solve complex software engineering tasks end-to-end.",
    icon: FiZap,
    progress: 40,
    tech: ["Python", "AutoGen", "GPT-4", "Redis", "Docker"],
    status: "Research Phase",
    color: "#00D4AA",
  },
  {
    title: "ML Model Monitoring Platform",
    description:
      "Creating a real-time monitoring dashboard for deployed ML models — tracking drift, performance degradation, and automated retraining triggers.",
    icon: FiTrendingUp,
    progress: 30,
    tech: ["React", "FastAPI", "Prometheus", "Grafana", "MLflow"],
    status: "Planning",
    color: "#FF6B9D",
  },
];

export default function CurrentlyBuilding() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-mono text-sm tracking-wider uppercase flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            // Currently Building
          </span>
          <h2 className="section-heading mt-3">
            What I&apos;m{" "}
            <span className="gradient-text">Working On</span>
          </h2>
          <p className="section-subheading">
            Always building, always learning — here&apos;s what&apos;s cooking in my lab right now.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="grid md:grid-cols-3 gap-6">
          {currentProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="glass-card-hover rounded-2xl p-6 group"
            >
              {/* Icon + Status */}
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${project.color}15`,
                    border: `1px solid ${project.color}30`,
                  }}
                >
                  <project.icon
                    className="w-5 h-5"
                    style={{ color: project.color }}
                  />
                </div>
                <span
                  className="text-[10px] font-mono px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: `${project.color}10`,
                    color: project.color,
                    border: `1px solid ${project.color}20`,
                  }}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-mono" style={{ color: project.color }}>
                    {project.progress}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={
                      isInView
                        ? { width: `${project.progress}%` }
                        : { width: 0 }
                    }
                    transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${project.color}, ${project.color}88)`,
                      boxShadow: `0 0 10px ${project.color}40`,
                    }}
                  />
                </div>
              </div>

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
