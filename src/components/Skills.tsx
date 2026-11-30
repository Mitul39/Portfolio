"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiDocker,
  SiGit,
  SiPostgresql,
  SiMongodb,
  SiFastapi,
  SiNodedotjs,
  SiHtml5,
  SiLinux,
  SiNumpy,
  SiPandas,
  SiOpencv,
  SiFlask,
  SiFigma,
} from "react-icons/si";
import { FaAws, FaCss3Alt } from "react-icons/fa";
import { FiCpu } from "react-icons/fi";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    description: "Building intelligent models that solve real problems",
    icon: "🧠",
    skills: [
      { name: "Python", icon: SiPython, level: 95, color: "#3776AB" },
      { name: "PyTorch", icon: SiPytorch, level: 90, color: "#EE4C2C" },
      { name: "TensorFlow", icon: SiTensorflow, level: 85, color: "#FF6F00" },
      { name: "Scikit-learn", icon: SiScikitlearn, level: 88, color: "#F7931E" },
      { name: "OpenCV", icon: SiOpencv, level: 82, color: "#5C3EE8" },
      { name: "NumPy", icon: SiNumpy, level: 92, color: "#013243" },
      { name: "Pandas", icon: SiPandas, level: 90, color: "#150458" },
    ],
  },
  {
    title: "Frontend",
    description: "Crafting beautiful, responsive interfaces",
    icon: "🎨",
    skills: [
      { name: "React", icon: SiReact, level: 90, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, level: 85, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, level: 88, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, level: 92, color: "#F7DF1E" },
      { name: "Tailwind", icon: SiTailwindcss, level: 90, color: "#06B6D4" },
      { name: "HTML5", icon: SiHtml5, level: 95, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, level: 92, color: "#1572B6" },
    ],
  },
  {
    title: "Backend & Database",
    description: "Engineering robust server-side systems",
    icon: "⚙️",
    skills: [
      { name: "FastAPI", icon: SiFastapi, level: 88, color: "#009688" },
      { name: "Node.js", icon: SiNodedotjs, level: 82, color: "#339933" },
      { name: "Flask", icon: SiFlask, level: 80, color: "#FFFFFF" },
      { name: "PostgreSQL", icon: SiPostgresql, level: 78, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, level: 80, color: "#47A248" },
    ],
  },
  {
    title: "Tools & DevOps",
    description: "Streamlining workflows and deployment",
    icon: "🛠️",
    skills: [
      { name: "Git", icon: SiGit, level: 90, color: "#F05032" },
      { name: "Docker", icon: SiDocker, level: 75, color: "#2496ED" },
      { name: "Linux", icon: SiLinux, level: 80, color: "#FCC624" },
      { name: "AWS", icon: FaAws, level: 70, color: "#FF9900" },
      { name: "Figma", icon: SiFigma, level: 72, color: "#F24E1E" },
    ],
  },
];

function SkillBar({
  name,
  Icon,
  level,
  color,
  delay,
  inView,
}: {
  name: string;
  Icon: React.ElementType;
  level: number;
  color: string;
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="group"
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="ml-auto text-xs font-mono text-gray-500">
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 10px ${color}40`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-mono text-sm tracking-wider uppercase">
            // Tech Stack
          </span>
          <h2 className="section-heading mt-3">
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subheading">
            25+ technologies across AI/ML, web development, and DevOps — 
            constantly expanding the toolkit.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(i)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === i
                  ? "text-white"
                  : "text-gray-400 hover:text-gray-200 bg-white/5 border border-white/10 hover:border-white/20"
              }`}
            >
              {activeCategory === i && (
                <motion.span
                  layoutId="activeCat"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dark rounded-xl border border-primary/30"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat.icon}</span>
                <span className="hidden sm:inline">{cat.title}</span>
              </span>
            </button>
          ))}
        </motion.div>

        {/* Skills Display */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Skill Bars */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">
                {skillCategories[activeCategory].icon}
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">
                  {skillCategories[activeCategory].title}
                </h3>
                <p className="text-xs text-gray-500">
                  {skillCategories[activeCategory].description}
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {skillCategories[activeCategory].skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  Icon={skill.icon}
                  level={skill.level}
                  color={skill.color}
                  delay={i * 0.08}
                  inView={true}
                />
              ))}
            </div>
          </motion.div>

          {/* All Tech Icons Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <FiCpu className="w-6 h-6 text-primary" />
              <div>
                <h3 className="font-heading text-lg font-semibold">
                  Full Tech Arsenal
                </h3>
                <p className="text-xs text-gray-500">
                  Everything in my development toolkit
                </p>
              </div>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {skillCategories.flatMap((cat) =>
                cat.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.15, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="group flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                  >
                    <skill.icon
                      className="w-6 h-6 transition-all duration-300 opacity-60 group-hover:opacity-100"
                      style={{ color: skill.color }}
                    />
                    <span className="text-[10px] text-gray-500 group-hover:text-gray-300 text-center leading-tight transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
