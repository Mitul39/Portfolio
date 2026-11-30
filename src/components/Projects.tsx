"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";

const projects = [
  {
    title: "Satellite Image Classifier",
    subtitle: "Agricultural Crop Classification System",
    description:
      "EuroSAT-based satellite image classification pipeline with post-processing for crop identification, rejection workflow for non-agricultural images, and automated PDF report generation.",
    image: "🛰️",
    categories: ["AI/ML"],
    tech: ["Python", "PyTorch", "FastAPI", "React", "EuroSAT"],
    features: [
      "10-class EuroSAT classification",
      "Crop-specific post-processing",
      "Non-agricultural rejection workflow",
    ],
    metrics: {
      accuracy: "92.4%",
      detail: "F1 score on test set",
    },
    github: "#",
    demo: "#",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    title: "Predictive Maintenance Dashboard",
    subtitle: "C-MAPSS Turbofan Engine RUL Prediction",
    description:
      "Production-ready dashboard for predicting Remaining Useful Life of turbofan engines using GRU + Attention mechanism with ensemble predictions and Test-Time Augmentation.",
    image: "🔧",
    categories: ["AI/ML", "Full-Stack"],
    tech: ["Python", "GRU", "Attention", "FastAPI", "React", "D3.js"],
    features: [
      "Fleet monitoring dashboard",
      "Maintenance timeline (Gantt)",
      "What-If simulator",
    ],
    metrics: {
      accuracy: "-18%",
      detail: "prediction error reduction",
    },
    github: "#",
    demo: "#",
    color: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "AI Code Review Assistant",
    subtitle: "Automated Code Quality Analysis",
    description:
      "An intelligent code review tool that analyzes pull requests, suggests improvements, detects potential bugs, and generates comprehensive review summaries using NLP.",
    image: "🤖",
    categories: ["AI/ML", "Tools"],
    tech: ["Python", "Transformers", "FastAPI", "React", "GitHub API"],
    features: [
      "Static analysis + AI insights",
      "Bug pattern detection",
      "Auto-generated PR summaries",
    ],
    metrics: {
      accuracy: "3x",
      detail: "faster code reviews",
    },
    github: "#",
    demo: "#",
    color: "from-purple-500/20 to-violet-500/20",
  },
  {
    title: "Real-Time Chat Application",
    subtitle: "WebSocket-Powered Messaging Platform",
    description:
      "A highly scalable real-time chat platform with end-to-end encryption, file sharing, typing indicators, and online presence tracking.",
    image: "💬",
    categories: ["Full-Stack"],
    tech: ["Next.js", "Socket.io", "Node.js", "MongoDB", "Redis"],
    features: [
      "E2E encrypted messaging",
      "Real-time typing indicators",
      "File & media sharing",
    ],
    metrics: {
      accuracy: "<50ms",
      detail: "message delivery latency",
    },
    github: "#",
    demo: "#",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Neural Style Transfer App",
    subtitle: "Real-Time Artistic Image Transformation",
    description:
      "A web application that applies artistic styles to images in real-time using neural style transfer with optimized CNN inference and WebGL acceleration.",
    image: "🎨",
    categories: ["AI/ML"],
    tech: ["PyTorch", "TorchScript", "Flask", "WebGL", "React"],
    features: [
      "Real-time style transfer",
      "15+ artistic styles",
      "Custom style training",
    ],
    metrics: {
      accuracy: "0.8s",
      detail: "inference per image",
    },
    github: "#",
    demo: "#",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Smart Task Manager",
    subtitle: "AI-Prioritized Productivity Tool",
    description:
      "An intelligent task management system that uses NLP to auto-categorize tasks, predict completion times, and suggest optimal scheduling using reinforcement learning.",
    image: "📋",
    categories: ["Full-Stack", "AI/ML"],
    tech: ["Next.js", "Python", "PostgreSQL", "Tailwind", "OpenAI"],
    features: [
      "NLP auto-categorization",
      "AI priority scoring",
      "Smart scheduling",
    ],
    metrics: {
      accuracy: "40%",
      detail: "productivity improvement",
    },
    github: "#",
    demo: "#",
    color: "from-teal-500/20 to-emerald-500/20",
  },
];

const filters = ["All", "AI/ML", "Full-Stack", "Tools"];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="glass-card rounded-2xl overflow-hidden h-full flex flex-col"
      >
        {/* Card Top - Visual */}
        <div
          className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}
        >
          <motion.span
            animate={isHovered ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-6xl"
          >
            {project.image}
          </motion.span>

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
            className="absolute inset-0 bg-dark/80 backdrop-blur-sm flex items-center justify-center gap-4"
          >
            <motion.a
              href={project.demo}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl bg-primary/20 border border-primary/30 text-primary hover:bg-primary/30 transition-colors"
            >
              <FiExternalLink className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={project.github}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              <FiGithub className="w-5 h-5" />
            </motion.a>
          </motion.div>

          {/* Metric badge */}
          <div className="absolute top-3 right-3 glass-card rounded-lg px-2.5 py-1.5 flex items-center gap-1.5">
            <FiStar className="w-3 h-3 text-yellow-400" />
            <span className="text-xs font-bold text-white">
              {project.metrics.accuracy}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Categories */}
          <div className="flex gap-2 mb-3">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="text-[10px] font-mono uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md"
              >
                {cat}
              </span>
            ))}
          </div>

          <h3 className="font-heading text-lg font-bold mb-1 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-gray-500 mb-3 font-mono">
            {project.subtitle}
          </p>
          <p className="text-sm text-gray-400 leading-relaxed mb-4 flex-1">
            {project.description}
          </p>

          {/* Key Features */}
          <div className="space-y-1.5 mb-4">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-xs text-gray-500"
              >
                <span className="w-1 h-1 rounded-full bg-secondary" />
                {feature}
              </div>
            ))}
          </div>

          {/* Metric Detail */}
          <div className="glass-card rounded-lg p-3 mb-4 text-center">
            <span className="text-lg font-bold gradient-text font-heading">
              {project.metrics.accuracy}
            </span>
            <span className="text-xs text-gray-500 ml-2">
              {project.metrics.detail}
            </span>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.tech.map((t) => (
              <span key={t} className="tech-pill text-[10px]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="relative py-24 md:py-32" ref={ref}>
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
            // Portfolio
          </span>
          <h2 className="section-heading mt-3">
            Things I&apos;ve{" "}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subheading">
            From deep learning research to production-ready web apps — every
            project tells a story of problem-solving and impact.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "text-gray-400 bg-white/5 border border-white/10 hover:text-white hover:border-white/20"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
