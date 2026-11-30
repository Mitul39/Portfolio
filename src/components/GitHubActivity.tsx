"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiStar, FiGitBranch, FiActivity } from "react-icons/fi";

interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
}

const GITHUB_USERNAME = "mitul"; // Replace with actual username

const fallbackRepos: GitHubRepo[] = [
  {
    name: "satellite-classifier",
    description: "Agricultural satellite image classification using EuroSAT with crop-specific post-processing",
    language: "Python",
    stars: 42,
    forks: 12,
    url: "#",
  },
  {
    name: "yolov12-dashboard",
    description: "Research dashboard for YOLOv12s + Swin-T hybrid model with Grad-CAM visualization",
    language: "TypeScript",
    stars: 38,
    forks: 8,
    url: "#",
  },
  {
    name: "predictive-maintenance",
    description: "C-MAPSS turbofan engine RUL prediction with GRU+Attention and ensemble TTA",
    language: "Python",
    stars: 31,
    forks: 15,
    url: "#",
  },
  {
    name: "neural-style-transfer",
    description: "Real-time artistic style transfer with optimized CNN inference and WebGL",
    language: "Python",
    stars: 27,
    forks: 6,
    url: "#",
  },
  {
    name: "ai-code-reviewer",
    description: "Automated code review assistant using NLP for PR analysis and bug detection",
    language: "Python",
    stars: 23,
    forks: 5,
    url: "#",
  },
  {
    name: "portfolio-website",
    description: "Personal portfolio built with Next.js, Tailwind CSS, and Framer Motion",
    language: "TypeScript",
    stars: 19,
    forks: 3,
    url: "#",
  },
];

const langColors: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Java: "#B07219",
  "C++": "#F34B7D",
  Go: "#00ADD8",
};

const stats = [
  { label: "Repositories", value: "30+", icon: FiGithub },
  { label: "Stars", value: "180+", icon: FiStar },
  { label: "Contributions", value: "500+", icon: FiActivity },
  { label: "Forks", value: "50+", icon: FiGitBranch },
];

export default function GitHubActivity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6`
        );
        if (res.ok) {
          const data = await res.json();
          const mapped = data.map(
            (r: {
              name: string;
              description: string;
              language: string;
              stargazers_count: number;
              forks_count: number;
              html_url: string;
            }) => ({
              name: r.name,
              description: r.description || "No description",
              language: r.language || "Unknown",
              stars: r.stargazers_count,
              forks: r.forks_count,
              url: r.html_url,
            })
          );
          if (mapped.length > 0) setRepos(mapped);
        }
      } catch {
        // Use fallback data
      }
    };

    fetchRepos();
  }, []);

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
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
            // Open Source
          </span>
          <h2 className="section-heading mt-3">
            GitHub{" "}
            <span className="gradient-text">Activity</span>
          </h2>
          <p className="section-subheading">
            Active contributor to the open-source ecosystem — building in public
            and sharing knowledge.
          </p>
        </motion.div>

        {/* GitHub Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              className="glass-card rounded-2xl p-5 text-center group hover:border-primary/20 transition-all duration-300"
            >
              <stat.icon className="w-5 h-5 mx-auto mb-2 text-gray-500 group-hover:text-primary transition-colors" />
              <div className="text-2xl font-bold gradient-text font-heading">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution Graph Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-sm font-semibold text-gray-300">
              Contribution Activity
            </h3>
            <span className="text-xs text-gray-500 font-mono">Last 12 months</span>
          </div>
          <div className="grid grid-cols-[repeat(52,1fr)] gap-[3px]">
            {Array.from({ length: 364 }, (_, i) => {
              const intensity = Math.random();
              const level =
                intensity < 0.3
                  ? "bg-white/5"
                  : intensity < 0.5
                  ? "bg-primary/20"
                  : intensity < 0.7
                  ? "bg-primary/40"
                  : intensity < 0.85
                  ? "bg-primary/60"
                  : "bg-primary/80";
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.1,
                    delay: 0.4 + (i / 364) * 0.5,
                  }}
                  className={`aspect-square rounded-[2px] ${level} hover:ring-1 hover:ring-primary/50 transition-all cursor-pointer`}
                />
              );
            })}
          </div>
          <div className="flex items-center justify-end gap-2 mt-3">
            <span className="text-[10px] text-gray-500">Less</span>
            {["bg-white/5", "bg-primary/20", "bg-primary/40", "bg-primary/60", "bg-primary/80"].map(
              (c) => (
                <div
                  key={c}
                  className={`w-3 h-3 rounded-[2px] ${c}`}
                />
              )
            )}
            <span className="text-[10px] text-gray-500">More</span>
          </div>
        </motion.div>

        {/* Pinned Repos */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card-hover rounded-xl p-5 group block"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FiGithub className="w-4 h-4 text-gray-500" />
                  <span className="font-heading text-sm font-semibold text-gray-200 group-hover:text-primary transition-colors">
                    {repo.name}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                {repo.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: langColors[repo.language] || "#888",
                    }}
                  />
                  {repo.language}
                </span>
                <span className="flex items-center gap-1">
                  <FiStar className="w-3 h-3" />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <FiGitBranch className="w-3 h-3" />
                  {repo.forks}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View Profile Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            <FiGithub className="w-4 h-4" />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
