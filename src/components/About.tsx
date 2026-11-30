"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCode, FiCpu, FiLayers, FiGitBranch } from "react-icons/fi";

const stats = [
  { label: "Projects Built", value: 15, suffix: "+", icon: FiCode },
  { label: "Technologies", value: 25, suffix: "+", icon: FiLayers },
  { label: "ML Models Trained", value: 10, suffix: "+", icon: FiCpu },
  { label: "GitHub Contributions", value: 500, suffix: "+", icon: FiGitBranch },
];

function AnimatedCounter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  return (
    <motion.span
      className="text-3xl md:text-4xl font-bold gradient-text font-heading"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
    >
      {inView ? (
        <motion.span
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
        >
          <CountUp target={target} />
          {suffix}
        </motion.span>
      ) : (
        "0" + suffix
      )}
    </motion.span>
  );
}

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        onViewportEnter={() => {
          if (!ref.current) return;
          let current = 0;
          const step = target / 40;
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            if (ref.current) {
              ref.current.textContent = Math.floor(current).toString();
            }
          }, 30);
        }}
      >
        0
      </motion.span>
    </motion.span>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">
            // About Me
          </span>
          <h2 className="section-heading mt-3">
            Crafting Intelligence,{" "}
            <span className="gradient-text">One Model at a Time</span>
          </h2>
          <p className="section-subheading">
            A passionate engineer bridging the gap between cutting-edge AI
            research and production-ready applications.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Profile Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square">
              {/* Decorative gradient ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-[2px] rotate-3 opacity-60">
                <div className="w-full h-full rounded-3xl bg-dark" />
              </div>

              {/* Profile card */}
              <div className="relative glass-card rounded-3xl p-8 flex flex-col items-center justify-center h-full">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-6 border border-white/10">
                  <span className="text-5xl font-heading font-bold gradient-text">
                    M
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-bold mb-2">Mitul</h3>
                <p className="text-gray-400 text-sm font-mono mb-4">
                  CSE &apos;27 • AI/ML Specialist
                </p>
                <div className="flex gap-2 flex-wrap justify-center">
                  {["Python", "TypeScript", "PyTorch", "React"].map((tech) => (
                    <span key={tech} className="tech-pill text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <p className="text-gray-300 leading-relaxed">
                I&apos;m a 3rd-year Computer Science Engineering student with an
                obsession for building things that think. From training deep
                learning models on satellite imagery to engineering full-stack
                dashboards, I thrive at the intersection of{" "}
                <span className="text-primary font-medium">
                  intelligent algorithms
                </span>{" "}
                and{" "}
                <span className="text-secondary font-medium">
                  elegant interfaces
                </span>
                .
              </p>
              <p className="text-gray-300 leading-relaxed">
                My work spans computer vision, NLP, predictive analytics, and
                modern web development. I believe the best AI solutions aren&apos;t
                just accurate — they&apos;re accessible, well-designed, and
                impactful.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm font-mono">
                &quot;The best way to predict the future is to build it.&quot; — I take
                this literally.
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Location", value: "India 🇮🇳" },
                { label: "Education", value: "B.Tech CSE" },
                { label: "Focus", value: "AI/ML" },
                { label: "Year", value: "3rd Year" },
              ].map((info) => (
                <div
                  key={info.label}
                  className="glass-card rounded-xl p-3 text-center"
                >
                  <p className="text-xs text-gray-500 mb-1">{info.label}</p>
                  <p className="text-sm font-medium text-gray-200">
                    {info.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="glass-card-hover rounded-2xl p-6 text-center group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                inView={isInView}
              />
              <p className="text-xs text-gray-500 mt-2 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
