"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Download, FlaskConical, Github } from "lucide-react";

interface LabProject {
  slug: string;
  category: string;
  title: string;
  description: string;
  screenshot_urls: string[];
  demo_url: string | null;
  github_url: string | null;
  download_url: string | null;
  price_cents: number;
}

const categories = [
  "all", "android", "web", "ai", "games", "open-source", "tools", "templates", "source-code",
];

export default function LabPage() {
  const [projects, setProjects] = useState<LabProject[]>([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/lab${category === "all" ? "" : `?category=${category}`}`, { cache: "no-store" })
      .then(async (response) => await response.json())
      .then((data) => {
        if (!active) return;
        setProjects(data.projects as LabProject[]);
        setLoading(false);
      })
      .catch(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">PERFEXO LAB</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-white mb-5">
          PERFEXO Lab
        </h1>
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 max-w-2xl mb-8">
          <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 font-light leading-relaxed">
            Projects built by PERFEXO: apps, AI experiments, developer tools and open-source work.
          </p>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`px-3 py-1.5 rounded-full border font-mono text-[10px] tracking-wider uppercase shrink-0 transition-colors ${
                category === item
                  ? "bg-white text-black border-white"
                  : "bg-[#0d0d0d] text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase py-12">Loading projects…</div>
        ) : projects.length === 0 ? (
          <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-8 shadow-subtle-card max-w-2xl">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
              <FlaskConical className="w-4 h-4" />
              <span>No projects published yet</span>
            </div>
            <p className="font-sans text-sm text-neutral-400 font-light leading-relaxed">
              The Lab catalogue is ready. Projects will appear here once an administrator publishes them.
              The encyclopedia remains the primary destination.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="rounded-xl bg-[#0e0e0e] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all p-6 shadow-subtle-card flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                    <Code2 className="w-4 h-4 text-neutral-500" />
                  </div>
                  <h3 className="font-serif text-2xl text-white">{project.title}</h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-neutral-850 flex items-center space-x-4 text-[10px] font-mono text-neutral-500">
                  {project.demo_url && (
                    <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center space-x-1">
                      <ArrowUpRight className="w-3 h-3" /><span>DEMO</span>
                    </a>
                  )}
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center space-x-1">
                      <Github className="w-3 h-3" /><span>SOURCE</span>
                    </a>
                  )}
                  {project.download_url && (
                    <a href={project.download_url} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center space-x-1">
                      <Download className="w-3 h-3" /><span>DOWNLOAD</span>
                    </a>
                  )}
                  {project.price_cents > 0 && <span>PAID (FUTURE)</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
