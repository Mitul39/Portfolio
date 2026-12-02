"use client";

import Reveal from "./Reveal";

const hackathons = [
  { title: "TechTonic Hackathon", status: "Winner" },
  { title: "Smart India Hackathon 2025", status: "Selected" },
  { title: "Smart Gujarat Hackathon 2024", status: "Selected" },
  { title: "C-Quest Hackathon", status: "Organizer" },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 lg:py-28 border-b border-border bg-canvas"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Expressive Section Header */}
        <Reveal className="flex items-end gap-5 pb-8 mb-14 border-b border-border">
          <span className="section-numeral">02</span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-1">
              Experience, Research &amp; Recognition
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
              Background &amp; Academic Record
            </h2>
          </div>
        </Reveal>

        {/* Horizontal Chronological Timeline Band (Internship + Education) */}
        <Reveal className="mb-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Internship Column (with Contained Flight Fare Data-Science Showcase) */}
            <div className="lg:col-span-7 min-w-0">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                <span className="font-mono text-xs uppercase tracking-wider text-accent font-medium">
                  May – June 2025 · Internship
                </span>
              </div>

              <h3 className="font-heading text-2xl font-semibold text-fg mb-1">
                Data Science Intern
              </h3>
              <p className="text-sm font-medium text-fg-muted mb-5">
                Tech Elecon Pvt. Ltd.
              </p>

              <ul className="space-y-2.5 text-sm text-fg-muted leading-[1.7] mb-6">
                <li className="flex gap-2.5">
                  <span className="text-accent font-mono">—</span>
                  <span>
                    Created a flight fare prediction tool using Random Forest
                    and Scikit-learn, including data cleaning, feature
                    engineering, and a Streamlit interface.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="text-accent font-mono">—</span>
                  <span>
                    Compared several models, including XGBoost and an MLP
                    Regressor, and wrapped the final model in an interactive
                    prediction app.
                  </span>
                </li>
              </ul>

              {/* Contained Flight Fare Prediction Data-Science Showcase */}
              <div className="editorial-card p-5 mb-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border">
                  <span className="font-mono text-xs font-medium text-fg">
                    Flight Fare Prediction — Modeling Pipeline
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    Streamlit Prediction App
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded bg-canvas border border-border">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle block mb-1">
                      01 / Preprocessing
                    </span>
                    <span className="font-medium text-fg">
                      Data Cleaning &amp; Feature Engineering
                    </span>
                  </div>
                  <div className="p-3 rounded bg-canvas border border-border">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle block mb-1">
                      02 / Comparison
                    </span>
                    <span className="font-medium text-fg">
                      Random Forest · XGBoost · MLP Regressor
                    </span>
                  </div>
                  <div className="p-3 rounded bg-canvas border border-border">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle block mb-1">
                      03 / Delivery
                    </span>
                    <span className="font-medium text-fg">
                      Interactive Streamlit Interface
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "Python",
                  "Scikit-learn",
                  "Random Forest",
                  "XGBoost",
                  "MLP Regressor",
                  "Streamlit",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-surface-subtle text-fg-muted border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Education Column */}
            <div className="lg:col-span-5 min-w-0">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-border">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-accent bg-canvas shrink-0" />
                <span className="font-mono text-xs uppercase tracking-wider text-fg-muted font-medium">
                  2023 – Present · Education
                </span>
              </div>

              <div className="editorial-card p-6 sm:p-7">
                <h3 className="font-heading text-2xl font-semibold text-fg mb-1">
                  CHARUSAT University
                </h3>
                <p className="text-sm text-fg-muted mb-6">
                  B.Tech in Computer Science and Engineering
                </p>

                <div className="py-5 my-5 border-y border-border flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-fg-subtle">
                    Cumulative GPA
                  </span>
                  <span className="font-heading text-4xl font-semibold tracking-tight text-fg">
                    8.80
                  </span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                  Core Coursework
                </p>
                <p className="text-sm text-fg-muted leading-relaxed">
                  Data Structures, Algorithms, Object-Oriented Programming
                  (OOP), and Database Management Systems (DBMS).
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Publications & Research + Hackathons Ledger */}
        <Reveal delay={80} className="grid lg:grid-cols-12 gap-8 lg:gap-10 pt-10 border-t border-border">
          {/* Publications & Research (Editorial Callout Style) */}
          <div className="lg:col-span-6 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-4">
              Publications &amp; Research · 2025
            </p>
            <div className="border-l-2 border-accent pl-5 py-1">
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-fg mb-2">
                Demystifying Misconceptions: Charting Student Math Misconceptions
              </h3>
              <p className="text-sm text-fg-muted leading-[1.7] mb-4">
                Built an NLP classifier with LightGBM that identifies student
                math misconceptions, and presented it at{" "}
                <span className="text-fg font-medium">SmartCom 2025, Pune</span>.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "LightGBM", "NLP", "SmartCom 2025"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-surface-subtle text-fg-muted border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hackathons & Activities (Hairline Ledger) */}
          <div className="lg:col-span-6 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-4">
              Hackathons &amp; Activities
            </p>
            <div className="border-t border-border divide-y divide-border">
              {hackathons.map((item) => (
                <div
                  key={item.title}
                  className="py-3.5 flex items-center justify-between gap-4 hover:bg-surface/60 px-2 -mx-2 rounded transition-colors"
                >
                  <span className="text-sm font-medium text-fg">
                    {item.title}
                  </span>
                  <span className="font-mono text-xs px-2.5 py-1 rounded bg-surface-subtle border border-border text-accent shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
