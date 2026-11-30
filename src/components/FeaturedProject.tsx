"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiArrowRight, FiGithub, FiExternalLink } from "react-icons/fi";

export default function FeaturedProject() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-mono text-sm tracking-wider uppercase">
            // Featured Project
          </span>
          <h2 className="section-heading mt-3">
            Spotlight:{" "}
            <span className="gradient-text">Research Dashboard</span>
          </h2>
        </motion.div>

        {/* Featured Project Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative glass-card rounded-3xl overflow-hidden group"
        >
          {/* Gradient border glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

          <div className="relative grid lg:grid-cols-2 gap-0">
            {/* Project Visual */}
            <div className="relative h-64 lg:h-auto bg-gradient-to-br from-dark-200 to-dark-300 overflow-hidden">
              {/* Animated mockup */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                  {/* Browser chrome */}
                  <div className="bg-dark-300 rounded-t-xl p-3 flex items-center gap-2 border border-white/10">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400/60" />
                    </div>
                    <div className="flex-1 bg-dark-400/50 rounded-md px-3 py-1 text-[10px] text-gray-500 font-mono">
                      yolov12-dashboard.vercel.app
                    </div>
                  </div>
                  {/* Dashboard preview */}
                  <div className="bg-dark-200 rounded-b-xl p-4 border border-white/10 border-t-0 space-y-3">
                    <div className="flex gap-2">
                      <div className="h-2 w-16 bg-primary/30 rounded-full" />
                      <div className="h-2 w-12 bg-secondary/30 rounded-full" />
                      <div className="h-2 w-20 bg-accent/30 rounded-full" />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center">
                          <div className={`w-8 h-8 rounded-lg ${i === 1 ? 'bg-primary/20' : i === 2 ? 'bg-secondary/20' : 'bg-accent/20'}`} />
                        </div>
                      ))}
                    </div>
                    <div className="h-20 rounded-lg bg-white/5 border border-white/5 flex items-end p-2 gap-1">
                      {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85].map(
                        (h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={
                              isInView ? { height: `${h}%` } : { height: 0 }
                            }
                            transition={{
                              duration: 0.5,
                              delay: 0.5 + i * 0.05,
                            }}
                            className="flex-1 rounded-sm bg-gradient-to-t from-primary/60 to-primary/20"
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 right-8 glass-card rounded-xl px-3 py-2 text-xs"
              >
                <span className="text-green-400">● </span>
                <span className="text-gray-300">mAP: 94.2%</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-8 left-8 glass-card rounded-xl px-3 py-2 text-xs"
              >
                <span className="text-primary">▲ </span>
                <span className="text-gray-300">+18% accuracy</span>
              </motion.div>
            </div>

            {/* Project Details */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {[
                    "YOLOv12",
                    "Swin Transformer",
                    "FastAPI",
                    "React",
                    "Grad-CAM",
                  ].map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="font-heading text-2xl md:text-3xl font-bold">
                  YOLOv12s + Swin-T Hybrid Model
                  <br />
                  <span className="gradient-text-secondary">
                    Agricultural Land Classification
                  </span>
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  A research-grade dashboard for satellite image classification
                  using a novel YOLOv12s backbone with Swin Transformer
                  attention. Features Grad-CAM visualizations, model comparison
                  benchmarks, and automated PDF report generation.
                </p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    {
                      label: "Accuracy Improvement",
                      value: "+18%",
                      detail: "vs YOLOv8 baseline",
                    },
                    {
                      label: "Inference Speed",
                      value: "23ms",
                      detail: "per satellite tile",
                    },
                    {
                      label: "Classification mAP",
                      value: "94.2%",
                      detail: "on EuroSAT dataset",
                    },
                  ].map((metric) => (
                    <div key={metric.label} className="text-center">
                      <div className="text-xl md:text-2xl font-bold gradient-text font-heading">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {metric.label}
                      </div>
                      <div className="text-[10px] text-gray-600 mt-0.5">
                        {metric.detail}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem → Solution → Impact */}
                <div className="space-y-3">
                  {[
                    {
                      tag: "Problem",
                      text: "Existing satellite classifiers lack real-time accuracy for precision agriculture",
                      color: "text-red-400",
                    },
                    {
                      tag: "Solution",
                      text: "Hybrid YOLOv12 + Swin-T with attention-based feature fusion and Grad-CAM explainability",
                      color: "text-primary",
                    },
                    {
                      tag: "Impact",
                      text: "18% accuracy gain over YOLOv8, production-ready dashboard with automated crop reports",
                      color: "text-green-400",
                    },
                  ].map((item) => (
                    <div
                      key={item.tag}
                      className="flex items-start gap-3 text-sm"
                    >
                      <span
                        className={`${item.color} font-mono font-bold text-xs mt-0.5 shrink-0 w-16`}
                      >
                        {item.tag}:
                      </span>
                      <span className="text-gray-400">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="#"
                    className="btn-primary text-sm"
                  >
                    <FiExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href="#"
                    className="btn-outline text-sm"
                  >
                    <FiGithub className="w-4 h-4" />
                    Source Code
                  </a>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-primary flex items-center gap-1 transition-colors"
                  >
                    Read Case Study
                    <FiArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
