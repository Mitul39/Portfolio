"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Gauge,
  Activity,
  Sliders,
  Calendar,
  Cpu,
  AlertTriangle,
} from "lucide-react";
import Reveal from "./Reveal";

type DatasetId = "FD001" | "FD002" | "FD003" | "FD004";
type HealthStatus = "All" | "Healthy" | "Warning" | "Critical" | "Grounded";

interface EngineUnit {
  id: string;
  dataset: DatasetId;
  status: Exclude<HealthStatus, "All">;
  rul: number;
  maxRul: number;
  uncertainty: number;
  cluster: string;
  sensors: { label: string; val: number; trend: string }[];
  attentionWeights: number[];
  maintCategory: "Inspection" | "Repair" | "Overhaul";
  maintWindow: string;
  maintNote: string;
}

const ENGINES: EngineUnit[] = [
  {
    id: "ENG-014",
    dataset: "FD001",
    status: "Healthy",
    rul: 118,
    maxRul: 140,
    uncertainty: 9,
    cluster: "Regime 2 (KMeans k=6)",
    sensors: [
      { label: "T24", val: 0.22, trend: "Stable" },
      { label: "T30", val: 0.28, trend: "Nominal" },
      { label: "T50", val: 0.19, trend: "Nominal" },
      { label: "P30", val: 0.31, trend: "Stable" },
      { label: "Nf", val: 0.25, trend: "Nominal" },
      { label: "Nc", val: 0.18, trend: "Nominal" },
      { label: "Ps30", val: 0.29, trend: "Stable" },
      { label: "phi", val: 0.21, trend: "Nominal" },
    ],
    attentionWeights: [0.12, 0.18, 0.24, 0.36, 0.45, 0.62, 0.78, 0.85],
    maintCategory: "Inspection",
    maintWindow: "Cycles 105–125",
    maintNote: "Routine borescope & sensor calibration check scheduled.",
  },
  {
    id: "ENG-072",
    dataset: "FD002",
    status: "Warning",
    rul: 46,
    maxRul: 140,
    uncertainty: 6,
    cluster: "Regime 4 (KMeans k=6)",
    sensors: [
      { label: "T24", val: 0.58, trend: "+2.1% drift" },
      { label: "T30", val: 0.64, trend: "+3.4% drift" },
      { label: "T50", val: 0.51, trend: "Elevated" },
      { label: "P30", val: 0.69, trend: "-1.8% pressure" },
      { label: "Nf", val: 0.62, trend: "Elevated" },
      { label: "Nc", val: 0.49, trend: "Moderate" },
      { label: "Ps30", val: 0.66, trend: "Elevated" },
      { label: "phi", val: 0.55, trend: "Drift" },
    ],
    attentionWeights: [0.15, 0.22, 0.38, 0.54, 0.71, 0.88, 0.94, 0.91],
    maintCategory: "Repair",
    maintWindow: "Cycles 32–45",
    maintNote: "HPC blade clearance check and fuel nozzle cleaning.",
  },
  {
    id: "ENG-139",
    dataset: "FD003",
    status: "Critical",
    rul: 19,
    maxRul: 140,
    uncertainty: 4,
    cluster: "Regime 1 (KMeans k=6)",
    sensors: [
      { label: "T24", val: 0.84, trend: "High temp" },
      { label: "T30", val: 0.91, trend: "Threshold" },
      { label: "T50", val: 0.78, trend: "Elevated" },
      { label: "P30", val: 0.88, trend: "Pressure drop" },
      { label: "Nf", val: 0.93, trend: "Spool variance" },
      { label: "Nc", val: 0.76, trend: "Elevated" },
      { label: "Ps30", val: 0.89, trend: "Degrading" },
      { label: "phi", val: 0.82, trend: "High ratio" },
    ],
    attentionWeights: [0.1, 0.16, 0.29, 0.48, 0.76, 0.92, 0.98, 1.0],
    maintCategory: "Overhaul",
    maintWindow: "Cycles 10–18",
    maintNote: "Priority shop visit prior to predicted failure boundary.",
  },
  {
    id: "ENG-211",
    dataset: "FD004",
    status: "Grounded",
    rul: 6,
    maxRul: 140,
    uncertainty: 2,
    cluster: "Regime 6 (KMeans k=6)",
    sensors: [
      { label: "T24", val: 0.94, trend: "Limit reached" },
      { label: "T30", val: 0.97, trend: "Limit reached" },
      { label: "T50", val: 0.89, trend: "Critical" },
      { label: "P30", val: 0.92, trend: "Critical" },
      { label: "Nf", val: 0.95, trend: "Critical" },
      { label: "Nc", val: 0.88, trend: "Critical" },
      { label: "Ps30", val: 0.93, trend: "Critical" },
      { label: "phi", val: 0.91, trend: "Critical" },
    ],
    attentionWeights: [0.08, 0.14, 0.3, 0.55, 0.81, 0.95, 0.99, 1.0],
    maintCategory: "Overhaul",
    maintWindow: "Immediate Hold",
    maintNote: "Engine grounded for full hot-section teardown.",
  },
];

const PIPELINE_STAGES = [
  {
    step: "01",
    title: "NASA C-MAPSS Sensor Data",
    detail: "Multivariate turbofan sensor streams across FD001–FD004.",
  },
  {
    step: "02",
    title: "KMeans Clustering (k=6)",
    detail: "Identifies distinct operating conditions (Altitude, Mach, TRA).",
  },
  {
    step: "03",
    title: "Cluster Normalization",
    detail: "Normalizes sensor readings relative to each operating regime.",
  },
  {
    step: "04",
    title: "Multi-Scale Feature Engineering",
    detail: "Extracts rolling trends, rates of change, and degradation cues.",
  },
  {
    step: "05",
    title: "Sequence Generation (50 Steps)",
    detail: "Sliding 50-cycle temporal windows fed into sequence networks.",
  },
  {
    step: "06",
    title: "Deep Learning Ensemble with Attention",
    detail: "Deep learning ensemble with temporal attention & uncertainty.",
  },
  {
    step: "07",
    title: "RUL & Health Classification",
    detail: "Outputs remaining cycles ± uncertainty and fleet health state.",
  },
  {
    step: "08",
    title: "FastAPI Inference",
    detail: "REST endpoints serving single-engine, what-if, and batch CSV jobs.",
  },
  {
    step: "09",
    title: "React Monitoring Dashboard",
    detail: "Interactive aerospace telemetry UI for fleet & maintenance teams.",
  },
];

const BENCHMARKS = [
  { label: "RMSE", value: "13.04" },
  { label: "R²", value: "0.90" },
  { label: "MAE", value: "8.96" },
  { label: "NASA Score", value: "1925" },
];

export default function AircraftChapter() {
  const [datasetFilter, setDatasetFilter] = useState<DatasetId | "ALL">("ALL");
  const [statusFilter, setStatusFilter] = useState<HealthStatus>("All");
  const [selectedEngineId, setSelectedEngineId] = useState<string>("ENG-072");
  const [activeModule, setActiveModule] = useState<
    "fleet" | "analytics" | "simulator" | "timeline"
  >("fleet");
  const [hoveredEngineId, setHoveredEngineId] = useState<string | null>(null);
  const [activePipelineIdx, setActivePipelineIdx] = useState<number>(5);

  // What-If Simulator Controls
  const [altitude, setAltitude] = useState<number>(25000);
  const [mach, setMach] = useState<number>(0.68);
  const [throttle, setThrottle] = useState<number>(78);

  const filteredEngines = ENGINES.filter((e) => {
    const dsMatch = datasetFilter === "ALL" || e.dataset === datasetFilter;
    const stMatch = statusFilter === "All" || e.status === statusFilter;
    return dsMatch && stMatch;
  });

  const activeEngine =
    ENGINES.find((e) => e.id === selectedEngineId) || ENGINES[1];

  // Illustrative What-If delta calculation relative to baseline (25k ft, 0.68 Mach, 78 TRA)
  const altDelta = ((25000 - altitude) / 25000) * 6;
  const machDelta = (0.68 - mach) * 28;
  const traDelta = (78 - throttle) * 0.45;
  const cycleDelta = Math.round(altDelta + machDelta + traDelta);
  const simulatedRul = Math.max(4, activeEngine.rul + cycleDelta);

  const statusColor = (status: EngineUnit["status"]) => {
    switch (status) {
      case "Healthy":
        return "text-emerald-300 bg-emerald-500/15 border-emerald-500/30";
      case "Warning":
        return "text-[#D4A359] bg-[#D4A359]/15 border-[#D4A359]/35";
      case "Critical":
        return "text-[#D8A7B1] bg-[#D8A7B1]/15 border-[#D8A7B1]/35";
      case "Grounded":
        return "text-rose-300 bg-rose-500/20 border-rose-500/40";
    }
  };

  return (
    <section
      id="chapter-02"
      className="spatial-section relative z-20 bg-transparent"
    >
      <div
        className="spatial-plane bg-[#060608] text-[#F5F1EA] pt-20 pb-28 border-t border-[#F5F1EA]/10 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Chapter Colontitle */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#F5F1EA]/55 pb-6 mb-10 border-b border-[#F5F1EA]/12">
          <span>NASA C-MAPSS · Aerospace Telemetry</span>
          <span>Chapter 02</span>
        </div>

        {/* 1. Chapter Introduction + 2. Cinematic Turbofan Visual */}
        <Reveal className="grid lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A359] mb-4">
              Predicting failure before it happens.
            </p>
            <h2 className="font-serif font-light uppercase text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.9] tracking-[-0.02em] text-[#F5F1EA] mb-5">
              Predictive Maintenance
              <br />
              <span className="italic text-[#C8B6E2]">of Aircraft Engines</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EA]/75 leading-relaxed max-w-xl mb-6">
              A deep-learning-based predictive maintenance platform that
              estimates Remaining Useful Life (RUL) of turbofan engines using
              multivariate sensor data from NASA&apos;s C-MAPSS dataset.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://github.com/Mitul39/RUL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F5F1EA] hover:text-[#D4A359] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="font-mono text-[11px] text-[#F5F1EA]/45">
                709 Total Engines · FD001–FD004
              </span>
            </div>
          </div>

          {/* Cinematic Turbofan Engine Technical Illustration */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#F5F1EA]/15 bg-[#0B0F14] p-5 relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#F5F1EA]/55 mb-3">
                <span>Turbofan Cross-Section</span>
                <span className="text-[#D4A359]">LPC · HPC · Combustor · HPT</span>
              </div>

              <svg
                viewBox="0 0 360 190"
                className="w-full h-44"
                role="img"
                aria-label="Technical turbofan engine schematic"
              >
                {/* Nacelle Outer Casing */}
                <path
                  d="M 30 35 Q 180 15 330 48 L 330 142 Q 180 175 30 155 Z"
                  fill="none"
                  stroke="rgba(245, 241, 234, 0.25)"
                  strokeWidth="1.5"
                />
                {/* Core Shaft */}
                <line
                  x1="20"
                  y1="95"
                  x2="345"
                  y2="95"
                  stroke="#D4A359"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Intake Fan Blades */}
                <g stroke="#C8B6E2" strokeWidth="1.5">
                  <line x1="56" y1="44" x2="56" y2="146" />
                  <line x1="66" y1="48" x2="66" y2="142" />
                </g>
                {/* Compressor Stages */}
                <g stroke="rgba(245, 241, 234, 0.45)" strokeWidth="1.2">
                  <line x1="115" y1="62" x2="115" y2="128" />
                  <line x1="130" y1="65" x2="130" y2="125" />
                  <line x1="145" y1="68" x2="145" y2="122" />
                </g>
                {/* Combustor Ring */}
                <rect
                  x="175"
                  y="68"
                  width="54"
                  height="54"
                  rx="8"
                  fill="rgba(216, 167, 177, 0.12)"
                  stroke="#D8A7B1"
                  strokeWidth="1.2"
                />
                {/* Turbine Stages */}
                <g stroke="#D4A359" strokeWidth="1.4">
                  <line x1="255" y1="64" x2="255" y2="126" />
                  <line x1="272" y1="60" x2="272" y2="130" />
                </g>
                {/* Sensor Probe Callouts */}
                <circle cx="66" cy="54" r="3" fill="#C8B6E2" />
                <text x="58" y="28" fill="#C8B6E2" fontSize="9" fontFamily="monospace">
                  T24 / Nf
                </text>
                <circle cx="145" cy="70" r="3" fill="#D4A359" />
                <text x="132" y="54" fill="#D4A359" fontSize="9" fontFamily="monospace">
                  T30 / P30
                </text>
                <circle cx="272" cy="64" r="3" fill="#D8A7B1" />
                <text x="262" y="42" fill="#D8A7B1" fontSize="9" fontFamily="monospace">
                  T50 / Ps30
                </text>
              </svg>
            </div>
          </div>
        </Reveal>

        {/* 3. Contained Aerospace Monitoring Interface */}
        <Reveal delay={60} className="mb-14">
          <div className="rounded-lg border border-[#F5F1EA]/15 bg-[#0B0F14] overflow-hidden shadow-2xl">
            {/* Dashboard Top Header + Documented V2 Benchmarks */}
            <div className="px-5 py-3.5 bg-[#10161F] border-b border-[#F5F1EA]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-[#D4A359]" />
                <span className="font-mono text-xs font-semibold text-[#F5F1EA]">
                  C-MAPSS Fleet Monitoring Console
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#F5F1EA]/10 text-[#F5F1EA]/80">
                  709 Engines
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px]">
                <span className="text-[#F5F1EA]/50 uppercase tracking-wider">
                  Reported V2 Model Benchmarks:
                </span>
                {BENCHMARKS.map((b) => (
                  <span key={b.label} className="text-[#F5F1EA]/80">
                    {b.label}{" "}
                    <strong className="text-[#D4A359] font-semibold">
                      {b.value}
                    </strong>
                  </span>
                ))}
              </div>
            </div>

            {/* Module Navigation Tabs */}
            <div className="px-5 pt-2.5 bg-[#0E131B] border-b border-[#F5F1EA]/10 flex flex-wrap gap-2">
              {[
                { id: "fleet", label: "A. Fleet Overview", icon: Gauge },
                { id: "analytics", label: "B. Engine Analytics", icon: Activity },
                { id: "simulator", label: "C. What-If Simulator", icon: Sliders },
                { id: "timeline", label: "D. Maintenance Timeline", icon: Calendar },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() =>
                    setActiveModule(
                      m.id as "fleet" | "analytics" | "simulator" | "timeline"
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs border-b-2 transition-colors ${
                    activeModule === m.id
                      ? "border-[#D4A359] text-[#F5F1EA]"
                      : "border-transparent text-[#F5F1EA]/55 hover:text-[#F5F1EA]"
                  }`}
                >
                  <m.icon className="w-3.5 h-3.5 text-[#D4A359]" />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {/* Module Body */}
            <div className="p-5 sm:p-6">
              {/* A. Fleet Overview */}
              {activeModule === "fleet" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* Dataset Filters */}
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      <span className="text-[#F5F1EA]/50 mr-1">Dataset:</span>
                      {(["ALL", "FD001", "FD002", "FD003", "FD004"] as const).map(
                        (ds) => (
                          <button
                            key={ds}
                            onClick={() => setDatasetFilter(ds)}
                            className={`px-2.5 py-1 rounded border transition-colors ${
                              datasetFilter === ds
                                ? "border-[#C8B6E2] text-[#C8B6E2] bg-[#C8B6E2]/10"
                                : "border-[#F5F1EA]/15 text-[#F5F1EA]/65 hover:text-[#F5F1EA]"
                            }`}
                          >
                            {ds}
                          </button>
                        )
                      )}
                    </div>

                    {/* Status Filters */}
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      {(
                        [
                          "All",
                          "Healthy",
                          "Warning",
                          "Critical",
                          "Grounded",
                        ] as const
                      ).map((st) => (
                        <button
                          key={st}
                          onClick={() => setStatusFilter(st)}
                          className={`px-2.5 py-1 rounded border transition-colors ${
                            statusFilter === st
                              ? "border-[#D4A359] text-[#D4A359] bg-[#D4A359]/10"
                              : "border-[#F5F1EA]/15 text-[#F5F1EA]/65 hover:text-[#F5F1EA]"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Engine Cards with Radial RUL Gauges */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredEngines.map((eng) => {
                      const pct = Math.min(100, Math.round((eng.rul / eng.maxRul) * 100));
                      const isSelected = eng.id === selectedEngineId;
                      const isHovered = eng.id === hoveredEngineId;
                      return (
                        <button
                          key={eng.id}
                          onClick={() => {
                            setSelectedEngineId(eng.id);
                            setActiveModule("analytics");
                          }}
                          onMouseEnter={() => setHoveredEngineId(eng.id)}
                          onMouseLeave={() => setHoveredEngineId(null)}
                          className={`p-4 rounded-md border text-left transition-all ${
                            isSelected
                              ? "border-[#D4A359] bg-[#131A24]"
                              : "border-[#F5F1EA]/12 bg-[#0F141C] hover:border-[#F5F1EA]/30"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs font-semibold text-[#F5F1EA]">
                              {eng.id} · {eng.dataset}
                            </span>
                            <span
                              className={`font-mono text-[10px] px-2 py-0.5 rounded border ${statusColor(
                                eng.status
                              )}`}
                            >
                              {eng.status}
                            </span>
                          </div>

                          {/* RUL Gauge Bar */}
                          <div className="mb-3">
                            <div className="flex items-baseline justify-between font-mono mb-1.5">
                              <span className="text-xl font-semibold text-[#F5F1EA]">
                                {eng.rul} cyc
                              </span>
                              <span className="text-[10px] text-[#F5F1EA]/55">
                                ±{eng.uncertainty} uncertainty
                              </span>
                            </div>
                            <div className="h-1.5 rounded bg-[#F5F1EA]/10 overflow-hidden">
                              <div
                                className="h-full bg-[#D4A359]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <p className="font-mono text-[10px] text-[#F5F1EA]/60">
                            {isHovered
                              ? `T30: ${eng.sensors[1].val} · T50: ${eng.sensors[2].val} (${eng.sensors[1].trend})`
                              : eng.cluster}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* B. Engine Analytics */}
              {activeModule === "analytics" && (
                <div className="grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 pb-3">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#F5F1EA]">
                          {activeEngine.id} ({activeEngine.dataset}) — RUL Trajectory &amp; Uncertainty
                        </span>
                        <p className="font-mono text-[11px] text-[#F5F1EA]/55">
                          {activeEngine.cluster}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#D4A359]">
                        {activeEngine.rul} ±{activeEngine.uncertainty} cyc
                      </span>
                    </div>

                    {/* Degradation Trajectory + Uncertainty Band */}
                    <svg
                      viewBox="0 0 400 130"
                      className="w-full h-32 rounded border border-[#F5F1EA]/10 bg-[#070A0E] p-2"
                      role="img"
                      aria-label="RUL degradation trajectory with uncertainty band"
                    >
                      <path
                        d="M 20 20 L 380 105 L 380 120 L 20 35 Z"
                        fill="rgba(200, 182, 226, 0.14)"
                      />
                      <path
                        d="M 20 27 Q 180 48 380 112"
                        fill="none"
                        stroke="#D4A359"
                        strokeWidth="2.2"
                      />
                      <line
                        x1="20"
                        y1="102"
                        x2="380"
                        y2="102"
                        stroke="#D8A7B1"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    {/* Temporal Attention Visualization */}
                    <div className="p-3.5 rounded border border-[#F5F1EA]/10 bg-[#0F141C]">
                      <div className="flex justify-between font-mono text-[10px] text-[#F5F1EA]/65 mb-2">
                        <span>Temporal Attention (50-Step Window Importance)</span>
                        <span>Recent Cycles →</span>
                      </div>
                      <div className="grid grid-cols-8 gap-1.5 items-end h-14">
                        {activeEngine.attentionWeights.map((w, i) => (
                          <div
                            key={i}
                            className="rounded-t bg-[#C8B6E2]"
                            style={{ height: `${Math.round(w * 100)}%`, opacity: 0.4 + w * 0.6 }}
                            title={`Window segment ${i + 1}: ${(w * 100).toFixed(0)}% attention`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sensor Heatmap & Key Trends */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="font-mono text-xs font-semibold text-[#F5F1EA] border-b border-[#F5F1EA]/10 pb-3">
                      Normalized Sensor Heatmap &amp; Key Trends
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {activeEngine.sensors.map((s) => (
                        <div
                          key={s.label}
                          className="p-3 rounded border border-[#F5F1EA]/12 font-mono"
                          style={{
                            backgroundColor:
                              s.val > 0.75
                                ? "rgba(216, 167, 177, 0.22)"
                                : s.val > 0.5
                                ? "rgba(212, 163, 89, 0.20)"
                                : "rgba(200, 182, 226, 0.12)",
                          }}
                        >
                          <span className="text-[10px] text-[#F5F1EA]/65 block">
                            {s.label}
                          </span>
                          <span className="text-sm font-semibold text-[#F5F1EA]">
                            {s.val.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-[#F5F1EA]/55 block mt-0.5">
                            {s.trend}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* C. What-If Simulator */}
              {activeModule === "simulator" && (
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 space-y-4 font-mono text-xs">
                    <div>
                      <div className="flex justify-between text-[#F5F1EA]/75 mb-1">
                        <label htmlFor="sim-alt">Altitude (ft)</label>
                        <span>{altitude.toLocaleString()} ft</span>
                      </div>
                      <input
                        id="sim-alt"
                        type="range"
                        min={0}
                        max={42000}
                        step={1000}
                        value={altitude}
                        onChange={(e) => setAltitude(Number(e.target.value))}
                        className="w-full accent-[#D4A359]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[#F5F1EA]/75 mb-1">
                        <label htmlFor="sim-mach">Mach Number</label>
                        <span>{mach.toFixed(2)}</span>
                      </div>
                      <input
                        id="sim-mach"
                        type="range"
                        min={0.25}
                        max={0.86}
                        step={0.01}
                        value={mach}
                        onChange={(e) => setMach(Number(e.target.value))}
                        className="w-full accent-[#C8B6E2]"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[#F5F1EA]/75 mb-1">
                        <label htmlFor="sim-tra">Throttle Resolver Angle (TRA)</label>
                        <span>{throttle}%</span>
                      </div>
                      <input
                        id="sim-tra"
                        type="range"
                        min={40}
                        max={100}
                        step={1}
                        value={throttle}
                        onChange={(e) => setThrottle(Number(e.target.value))}
                        className="w-full accent-[#D8A7B1]"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 rounded border border-[#F5F1EA]/12 bg-[#0F141C]">
                    <div className="flex items-baseline justify-between pb-3 mb-3 border-b border-[#F5F1EA]/10 font-mono">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#F5F1EA]/55 block">
                          Baseline ({activeEngine.id}) vs Simulated RUL
                        </span>
                        <span className="text-2xl font-semibold text-[#F5F1EA]">
                          {simulatedRul} cycles
                        </span>
                      </div>
                      <span
                        className={`text-sm font-semibold ${
                          cycleDelta >= 0 ? "text-emerald-300" : "text-[#D8A7B1]"
                        }`}
                      >
                        {cycleDelta >= 0 ? `+${cycleDelta}` : cycleDelta} cycles
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 360 90"
                      className="w-full h-24 rounded bg-[#070A0E] border border-[#F5F1EA]/10 p-2"
                      role="img"
                      aria-label="Baseline versus simulated RUL comparison"
                    >
                      <path
                        d="M 15 20 Q 170 40 340 72"
                        fill="none"
                        stroke="rgba(245,241,234,0.4)"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                      <path
                        d={`M 15 20 Q 170 ${Math.max(22, 40 - cycleDelta * 0.4)} 340 ${Math.min(
                          84,
                          Math.max(16, 72 - cycleDelta * 0.6)
                        )}`}
                        fill="none"
                        stroke="#D4A359"
                        strokeWidth="2.2"
                      />
                    </svg>
                  </div>
                </div>
              )}

              {/* D. Maintenance Timeline */}
              {activeModule === "timeline" && (
                <div className="space-y-3 font-mono text-xs">
                  {ENGINES.map((eng) => (
                    <div
                      key={eng.id}
                      className="p-3.5 rounded border border-[#F5F1EA]/12 bg-[#0F141C] grid sm:grid-cols-12 gap-3 items-center"
                    >
                      <div className="sm:col-span-3">
                        <span className="font-semibold text-[#F5F1EA] block">
                          {eng.id}
                        </span>
                        <span className="text-[10px] text-[#D4A359]">
                          {eng.maintCategory} · {eng.maintWindow}
                        </span>
                      </div>
                      <div className="sm:col-span-4">
                        <div className="h-2 rounded bg-[#F5F1EA]/10 overflow-hidden">
                          <div
                            className="h-full bg-[#C8B6E2]"
                            style={{
                              width: `${Math.max(8, Math.round((eng.rul / eng.maxRul) * 100))}%`,
                            }}
                          />
                        </div>
                      </div>
                      <p className="sm:col-span-5 text-[11px] text-[#F5F1EA]/70">
                        {eng.maintNote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Benchmark Disclaimer */}
            <div className="px-5 py-2.5 bg-[#090D12] border-t border-[#F5F1EA]/10 flex items-center gap-2 font-mono text-[10px] text-[#F5F1EA]/50">
              <AlertTriangle className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
              <span>
                Reported V2 validation benchmarks (RMSE 13.04, R² 0.90, MAE 8.96,
                NASA Score 1925) reflect C-MAPSS test evaluation, not real-world
                aircraft operational performance.
              </span>
            </div>
          </div>
        </Reveal>

        {/* 4. Interactive ML Architecture Pipeline */}
        <Reveal delay={80} className="mb-14">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8B6E2] mb-5">
            <Cpu className="w-3.5 h-3.5" />
            <span>Documented ML Architecture Pipeline</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2 mb-4">
            {PIPELINE_STAGES.map((st, idx) => (
              <button
                key={st.step}
                onClick={() => setActivePipelineIdx(idx)}
                className={`p-3 rounded border text-left transition-colors ${
                  activePipelineIdx === idx
                    ? "border-[#C8B6E2] bg-[#C8B6E2]/12 text-[#F5F1EA]"
                    : "border-[#F5F1EA]/12 bg-[#0B0F14] text-[#F5F1EA]/70 hover:border-[#F5F1EA]/30"
                }`}
              >
                <span className="font-mono text-[10px] text-[#D4A359] block mb-1">
                  {st.step}
                </span>
                <span className="font-mono text-[11px] leading-snug block">
                  {st.title}
                </span>
              </button>
            ))}
          </div>

          <div className="p-4 rounded border border-[#F5F1EA]/12 bg-[#0B0F14] font-mono text-xs text-[#F5F1EA]/85">
            <span className="text-[#C8B6E2] mr-2">
              Stage {PIPELINE_STAGES[activePipelineIdx].step}:
            </span>
            {PIPELINE_STAGES[activePipelineIdx].detail}
          </div>
        </Reveal>

        {/* 5. NASA C-MAPSS Sub-Dataset Breakdown (709 Engines) */}
        <Reveal delay={90} className="mb-14">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A359]">
              NASA C-MAPSS Benchmark · 709 Total Engines
            </span>
            <span className="font-mono text-[11px] text-[#F5F1EA]/50">
              26 columns / cycle (3 settings + 21 sensors)
            </span>
          </div>

          <div className="rounded-lg border border-[#F5F1EA]/15 bg-[#0B0F14] overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-xs">
              <thead>
                <tr className="border-b border-[#F5F1EA]/12 bg-[#10161F] text-[#F5F1EA]/60 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Sub-Dataset</th>
                  <th className="py-3 px-4">Train Engines</th>
                  <th className="py-3 px-4">Operating Conditions</th>
                  <th className="py-3 px-4">Fault Modes</th>
                  <th className="py-3 px-4 text-right">V2 Test RMSE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F1EA]/10 text-[#F5F1EA]/85">
                {[
                  {
                    id: "FD001",
                    engines: 100,
                    conditions: "1 (Sea Level)",
                    faults: "1 (HPC Degradation)",
                    rmse: "13.31",
                  },
                  {
                    id: "FD002",
                    engines: 260,
                    conditions: "6 (Variable Flight Regimes)",
                    faults: "1 (HPC Degradation)",
                    rmse: "12.81",
                  },
                  {
                    id: "FD003",
                    engines: 100,
                    conditions: "1 (Sea Level)",
                    faults: "2 (HPC + Fan Degradation)",
                    rmse: "12.05",
                  },
                  {
                    id: "FD004",
                    engines: 249,
                    conditions: "6 (Variable Flight Regimes)",
                    faults: "2 (HPC + Fan Degradation)",
                    rmse: "13.67",
                  },
                ].map((row) => (
                  <tr key={row.id} className="hover:bg-[#F5F1EA]/[0.03]">
                    <td className="py-3 px-4 font-semibold text-[#C8B6E2]">
                      {row.id}
                    </td>
                    <td className="py-3 px-4">{row.engines}</td>
                    <td className="py-3 px-4 text-[#F5F1EA]/75">
                      {row.conditions}
                    </td>
                    <td className="py-3 px-4 text-[#F5F1EA]/75">{row.faults}</td>
                    <td className="py-3 px-4 text-right font-semibold text-[#D4A359]">
                      {row.rmse}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#F5F1EA]/15 bg-[#10161F]/70 text-[#F5F1EA]">
                  <td className="py-3 px-4 font-semibold">Total</td>
                  <td className="py-3 px-4 font-semibold text-[#D4A359]">
                    709 Engines
                  </td>
                  <td colSpan={2} className="py-3 px-4 text-[#F5F1EA]/60">
                    Overall V2 Validation Across FD001–FD004
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-[#D4A359]">
                    13.04
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Reveal>

        {/* 8. Technology Stack & 9. Transition to Chapter 03 */}
        <div className="pt-8 border-t border-[#F5F1EA]/12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {[
              "Python",
              "TensorFlow",
              "FastAPI",
              "React",
              "Scikit-learn",
              "Recharts",
              "D3.js",
            ].map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded text-xs font-mono bg-[#F5F1EA]/5 border border-[#F5F1EA]/12 text-[#F5F1EA]/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="w-full pt-6 mt-4 border-t border-[#F5F1EA]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-[#F5F1EA]/60">
            <span>End of Chapter 02 · C-MAPSS</span>
            <a
              href="#chapter-03"
              className="text-[#D4A359] hover:text-[#F5F1EA] transition-colors"
            >
              Continue to Chapter 03 — SmartCom 2025 ↓
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
