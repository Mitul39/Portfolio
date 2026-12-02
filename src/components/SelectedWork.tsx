"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Folder,
  FileCode2,
  Download,
  Wifi,
  WifiOff,
  Terminal,
  Bot,
  Play,
} from "lucide-react";
import Reveal from "./Reveal";

const devMirrorFiles = [
  {
    id: "editor",
    path: "src/editor/yjs-monaco.ts",
    name: "yjs-monaco.ts",
    previewTitle: "Collaborative Canvas · Live Preview",
    consoleOut: [
      "[ws] Room 'workspace-42' synced via Yjs CRDT",
      "[awareness] Collaborator cursor active (Editor)",
      "[bridge] Isolated iframe console bridge ready",
    ],
    code: [
      { ln: "01", text: "import * as Y from 'yjs';" },
      { ln: "02", text: "import { WebsocketProvider } from 'y-websocket';" },
      { ln: "03", text: "import { MonacoBinding } from 'y-monaco';" },
      { ln: "04", text: "" },
      { ln: "05", text: "const ydoc = new Y.Doc();" },
      { ln: "06", text: "const provider = new WebsocketProvider(WS_URL, roomId, ydoc);" },
      { ln: "07", text: "const ytext = ydoc.getText('monaco');" },
      { ln: "08", text: "" },
      { ln: "09", text: "new MonacoBinding(ytext, model, new Set([editor])," },
      { ln: "10", text: "  provider.awareness);" },
    ],
  },
  {
    id: "storage",
    path: "src/sync/offline-autosave.ts",
    name: "offline-autosave.ts",
    previewTitle: "Persistence · Offline-First Cache",
    consoleOut: [
      "[autosave] Debounce 800ms -> MongoDB write queued",
      "[cache] localStorage mirror updated",
      "[auth] Prisma session verified (PostgreSQL)",
    ],
    code: [
      { ln: "01", text: "export async function autosaveWorkspace(id: string, files: FileMap) {" },
      { ln: "02", text: "  localStorage.setItem(`devmirror:${id}`, JSON.stringify(files));" },
      { ln: "03", text: "  const dbHealthy = await pingMongoHealth();" },
      { ln: "04", text: "  if (!dbHealthy) return { mode: 'offline-cache' };" },
      { ln: "05", text: "" },
      { ln: "06", text: "  await debouncedMongoSave(id, files);" },
      { ln: "07", text: "  return { mode: 'mongodb-synced' };" },
      { ln: "08", text: "}" },
    ],
  },
  {
    id: "ollama",
    path: "src/ai/ollama-bridge.ts",
    name: "ollama-bridge.ts",
    previewTitle: "Local Ollama AI · Context Assistant",
    consoleOut: [
      "[ollama] Connected to local runtime",
      "[context] Workspace tree & active buffer attached",
      "[export] ZIP archive generator ready",
    ],
    code: [
      { ln: "01", text: "export async function askLocalOllama(prompt: string, fileCtx: string) {" },
      { ln: "02", text: "  return fetch('/api/ollama/generate', {" },
      { ln: "03", text: "    method: 'POST'," },
      { ln: "04", text: "    body: JSON.stringify({ prompt, context: fileCtx })," },
      { ln: "05", text: "  });" },
      { ln: "06", text: "}" },
    ],
  },
];

const ollamaReplies: Record<string, string> = {
  crdt: "Yjs CRDT merges concurrent Monaco edits deterministically over WebSockets while broadcasting cursor positions via provider.awareness.",
  offline: "Edits write immediately to localStorage, then debounce to MongoDB. If the DB health check fails, work continues offline without data loss.",
  auth: "Authentication uses PostgreSQL + Prisma with GitHub OAuth and email credentials (NextAuth.js, bcrypt, JWT) for Owner, Editor, and Viewer roles.",
};

const architecturePillars = [
  {
    num: "01",
    title: "Monaco + Yjs CRDT",
    desc: "Simultaneous multi-user editing over WebSockets with live collaborator cursor awareness and conflict-free state merging.",
  },
  {
    num: "02",
    title: "Offline-First Sync",
    desc: "Immediate localStorage caching paired with debounced MongoDB autosave whenever the database health check passes.",
  },
  {
    num: "03",
    title: "PostgreSQL + Prisma Auth",
    desc: "GitHub OAuth and email credentials (NextAuth.js, bcrypt, JWT) enforcing Owner, Editor, and Viewer project roles.",
  },
  {
    num: "04",
    title: "Ollama AI, Preview & ZIP",
    desc: "Local Ollama AI assistant, isolated live preview with console bridge, and project file management with ZIP export.",
  },
];

export default function SelectedWork() {
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [rightPane, setRightPane] = useState<"preview" | "ollama">("preview");
  const [isOfflineSim, setIsOfflineSim] = useState(false);
  const [zipExported, setZipExported] = useState(false);
  const [ollamaTopic, setOllamaTopic] = useState<"crdt" | "offline" | "auth">("crdt");

  const activeFile = devMirrorFiles[selectedFileIdx];

  return (
    <section
      id="work"
      className="spatial-section relative z-10 -mt-12 bg-transparent"
    >
      <div
        className="spatial-plane rounded-t-[28px] sm:rounded-t-[36px] bg-[#F5F1EA] text-[#141418] pt-14 sm:pt-20 pb-24 border-t border-[#141418]/10 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Grail-Inspired Chapter Colontitle */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#141418]/60 pb-6 mb-10 border-b border-[#141418]/12">
          <span>Collaborative Cloud IDE</span>
          <span>Chapter 01</span>
        </div>

        {/* Expressive Display Serif Chapter Headline (Enlarged Project Name) */}
        <Reveal className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif font-light uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.88] tracking-[-0.02em] text-[#141418]">
              Dev<span className="italic text-[#8C5A64]">Mirror</span>
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#141418]/60 mt-3">
              Real-Time Collaborative Cloud IDE
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <p className="text-sm sm:text-base text-[#141418]/75 leading-relaxed">
              A browser-based collaborative code editor engineered around Monaco
              and Yjs CRDTs—pairing real-time WebSocket synchronization with
              offline-first persistence, local Ollama AI assistance, isolated
              live previews, and ZIP export.
            </p>
            <div>
              <a
                href="https://github.com/Mitul39/Dev_Mirror"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-medium text-[#141418] hover:text-[#8C5A64] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Contained Dark IDE Product Interface */}
        <Reveal delay={60}>
          <div className="rounded-lg border border-[#141418]/15 bg-[#0D1117] text-[#E6EDF3] overflow-hidden shadow-2xl">
            {/* IDE Top Bar */}
            <div className="px-4 py-3 bg-[#161B22] border-b border-[#30363D] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-semibold text-[#F5F1EA]">
                  DevMirror
                </span>
                <span className="font-mono text-[11px] text-[#8B949E] truncate">
                  {activeFile.path}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#C8B6E2]/15 text-[#C8B6E2] border border-[#C8B6E2]/30">
                  Yjs CRDT · 2 Cursors
                </span>

                <button
                  onClick={() => setIsOfflineSim(!isOfflineSim)}
                  className={`inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-0.5 rounded-full border transition-colors ${
                    isOfflineSim
                      ? "bg-[#D4A359]/15 text-[#D4A359] border-[#D4A359]/40"
                      : "bg-emerald-950/60 text-emerald-300 border-emerald-500/30"
                  }`}
                >
                  {isOfflineSim ? (
                    <>
                      <WifiOff className="w-3 h-3" />
                      <span>localStorage Fallback</span>
                    </>
                  ) : (
                    <>
                      <Wifi className="w-3 h-3" />
                      <span>MongoDB Autosave</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setZipExported(true);
                    setTimeout(() => setZipExported(false), 2000);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#21262D] hover:bg-[#30363D] text-[#F5F1EA] border border-[#30363D] transition-colors"
                >
                  <Download className="w-3 h-3" />
                  <span>{zipExported ? "ZIP Ready" : "Export ZIP"}</span>
                </button>
              </div>
            </div>

            {/* IDE Workbench: File Tree | Monaco Buffer | Preview / Ollama */}
            <div className="grid lg:grid-cols-12 min-h-[300px]">
              {/* File Tree */}
              <div className="lg:col-span-3 bg-[#0D1117] border-b lg:border-b-0 lg:border-r border-[#30363D] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8B949E] mb-3 px-1">
                  <Folder className="w-3.5 h-3.5 text-[#D4A359]" />
                  <span>Project Files</span>
                </div>
                <div className="space-y-1">
                  {devMirrorFiles.map((file, idx) => (
                    <button
                      key={file.id}
                      onClick={() => setSelectedFileIdx(idx)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-left font-mono text-xs transition-colors ${
                        selectedFileIdx === idx
                          ? "bg-[#1F242D] text-[#F5F1EA]"
                          : "text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22]"
                      }`}
                    >
                      <FileCode2 className="w-3.5 h-3.5 text-[#C8B6E2] shrink-0" />
                      <span className="truncate">{file.name}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-3 border-t border-[#30363D] px-1 font-mono text-[10px] text-[#8B949E] space-y-1">
                  <div>Auth: PostgreSQL + Prisma</div>
                  <div>Roles: Owner · Editor · Viewer</div>
                </div>
              </div>

              {/* Monaco Code Buffer */}
              <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#30363D] bg-[#0D1117] p-4 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto">
                <div className="space-y-1">
                  {activeFile.code.map((line) => (
                    <div key={line.ln} className="flex gap-3">
                      <span className="text-[#4B5563] select-none w-5 text-right shrink-0">
                        {line.ln}
                      </span>
                      <span className="text-[#D1D5DB] whitespace-pre">
                        {line.text || " "}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Preview + Console Bridge OR Local Ollama AI */}
              <div className="lg:col-span-4 bg-[#11161D] flex flex-col">
                <div className="px-3 pt-2.5 border-b border-[#30363D] flex items-center gap-1">
                  <button
                    onClick={() => setRightPane("preview")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] rounded-t transition-colors ${
                      rightPane === "preview"
                        ? "bg-[#0D1117] text-[#F5F1EA] border-t border-x border-[#30363D]"
                        : "text-[#8B949E] hover:text-[#E6EDF3]"
                    }`}
                  >
                    <Play className="w-3 h-3 text-[#D4A359]" />
                    <span>Preview &amp; Console</span>
                  </button>
                  <button
                    onClick={() => setRightPane("ollama")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[11px] rounded-t transition-colors ${
                      rightPane === "ollama"
                        ? "bg-[#0D1117] text-[#F5F1EA] border-t border-x border-[#30363D]"
                        : "text-[#8B949E] hover:text-[#E6EDF3]"
                    }`}
                  >
                    <Bot className="w-3 h-3 text-[#C8B6E2]" />
                    <span>Ollama AI</span>
                  </button>
                </div>

                {rightPane === "preview" ? (
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3 font-mono text-[11px]">
                    <div className="p-3 rounded bg-[#161B22] border border-[#30363D]">
                      <span className="text-[10px] uppercase tracking-wider text-[#D4A359] block mb-1">
                        Isolated Live Preview
                      </span>
                      <p className="text-xs text-[#F5F1EA]">
                        {activeFile.previewTitle}
                      </p>
                    </div>

                    <div className="p-3 rounded bg-[#090D12] border border-[#30363D] space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8B949E] mb-1">
                        <Terminal className="w-3 h-3 text-[#C8B6E2]" />
                        <span>Console Bridge</span>
                      </div>
                      {activeFile.consoleOut.map((log) => (
                        <p key={log} className="text-[11px] text-[#9CA3AF]">
                          {log}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3 font-mono text-[11px]">
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: "crdt", label: "Explain CRDT" },
                        { id: "offline", label: "Offline Sync" },
                        { id: "auth", label: "Prisma Auth" },
                      ].map((chip) => (
                        <button
                          key={chip.id}
                          onClick={() =>
                            setOllamaTopic(chip.id as "crdt" | "offline" | "auth")
                          }
                          className={`px-2 py-1 rounded text-[10px] border transition-colors ${
                            ollamaTopic === chip.id
                              ? "bg-[#1F242D] text-[#C8B6E2] border-[#C8B6E2]/40"
                              : "bg-[#161B22] text-[#8B949E] border-[#30363D]"
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                    <div className="p-3 rounded bg-[#161B22] border border-[#30363D] text-[#D1D5DB] leading-relaxed">
                      {ollamaReplies[ollamaTopic]}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Numbered Editorial Architecture Breakdown (01-04) */}
        <Reveal delay={100} className="mt-12 border-t border-[#141418]/12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#141418]/12">
            {architecturePillars.map((item) => (
              <div key={item.num} className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-xs text-[#8C5A64] block mb-2">
                  {item.num}
                </span>
                <h3 className="font-serif text-xl font-medium text-[#141418] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#141418]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Transition Cue to Chapter 02 */}
        <div className="mt-12 pt-6 border-t border-[#141418]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-[#141418]/60">
          <span>End of Chapter 01 · DevMirror</span>
          <a
            href="#chapter-02"
            className="text-[#141418] hover:text-[#8C5A64] transition-colors"
          >
            Continue to Chapter 02 — Aircraft Predictive Maintenance ↓
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
