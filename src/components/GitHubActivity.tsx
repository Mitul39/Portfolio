"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import Reveal from "./Reveal";

interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  url: string;
}

const GITHUB_USERNAME = "Mitul39";

const fallbackRepos: GitHubRepo[] = [
  {
    name: "DevMirror",
    description:
      "Real-time collaborative cloud IDE using Monaco, Yjs (CRDT), WebSockets, and offline-first storage.",
    language: "TypeScript",
    url: "https://github.com/Mitul39",
  },
  {
    name: "Aircraft-Engine-Predictive-Maintenance",
    description:
      "Remaining Useful Life (RUL) estimation for aircraft engines with CNN + BiLSTM, FastAPI, and React.",
    language: "Python",
    url: "https://github.com/Mitul39",
  },
  {
    name: "Student-Math-Misconceptions",
    description:
      "NLP classifier with LightGBM identifying student math misconceptions, presented at SmartCom 2025.",
    language: "Python",
    url: "https://github.com/Mitul39",
  },
  {
    name: "Tech-Elecon-Flight-Fare-Predictor",
    description:
      "Flight fare prediction tool with Scikit-learn, Random Forest, XGBoost, and Streamlit interface.",
    language: "Python",
    url: "https://github.com/Mitul39",
  },
];

export default function GitHubActivity() {
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=4`
        );
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const mapped = data.slice(0, 4).map(
              (r: {
                name: string;
                description: string;
                language: string;
                html_url: string;
              }) => ({
                name: r.name,
                description: r.description || "Public repository",
                language: r.language || "Code",
                url: r.html_url,
              })
            );
            if (mapped.length > 0) setRepos(mapped);
          }
        }
      } catch {
        // Fallback to verified local repo descriptions
      }
    };

    fetchRepos();
  }, []);

  return (
    <section className="py-24 lg:py-28 border-b border-border bg-canvas">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 pb-8 mb-12 border-b border-border">
          <div className="flex items-end gap-5">
            <span className="section-numeral">04</span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium mb-1">
                Open Source
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-fg">
                Public Repositories
              </h2>
            </div>
          </div>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-mono font-medium border border-border bg-surface text-fg hover:border-border-strong transition-colors group"
          >
            <span>github.com/{GITHUB_USERNAME}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-fg-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>

        {/* Architectural Hairline-Ruled 2x2 Grid */}
        <Reveal delay={60}>
          <div className="grid sm:grid-cols-2 border-t border-l border-border">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 border-r border-b border-border bg-canvas hover:bg-surface transition-colors duration-150 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FolderGit2 className="w-4 h-4 text-accent shrink-0" />
                      <span className="font-heading font-semibold text-base text-fg group-hover:text-accent transition-colors truncate">
                        {repo.name}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-fg-muted group-hover:text-accent shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-fg-muted leading-relaxed line-clamp-2 mb-5">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-fg-subtle">
                  <span>{repo.language}</span>
                  <span>Public</span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
