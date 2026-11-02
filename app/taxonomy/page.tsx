"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  BarChart3,
  FileText,
  Search,
  Filter,
} from "lucide-react";
import { MASTER_TAXONOMY, MasterDomain } from "@/data/masterTaxonomy";
import { getMasterCatalogSummary, getNextRecommendedResearchBatch } from "@/data/catalogTracker";
import { useTechContext } from "@/context/TechContext";

export default function MasterTaxonomyPage() {
  const { technologies } = useTechContext();
  const summary = getMasterCatalogSummary();
  const nextBatch = getNextRecommendedResearchBatch();

  const [selectedDomainLetter, setSelectedDomainLetter] = useState<string>("ALL");
  const [searchFilter, setSearchFilter] = useState<string>("");

  const filteredDomains = MASTER_TAXONOMY.filter((dom) => {
    if (selectedDomainLetter !== "ALL" && dom.letter !== selectedDomainLetter) {
      return false;
    }
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    return (
      dom.name.toLowerCase().includes(q) ||
      dom.description.toLowerCase().includes(q) ||
      dom.subdomains.some(
        (sub) =>
          sub.name.toLowerCase().includes(q) ||
          sub.technologiesToResearch.some((t) => t.toLowerCase().includes(q))
      )
    );
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <Layers className="w-4 h-4" />
            <span>GLOBAL TAXONOMY & PROGRESS TRACKER</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            Master Technology Catalog
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-3xl leading-relaxed">
            The systematically organized A-to-Z taxonomy of human technological civilization.
            Tracking 26 master domains, hundreds of subdomains, and an expandable master registry
            distinguishing established technologies from prototypes, research, and speculative concepts.
          </p>

          {/* Letter Navigation Bar A to Z */}
          <div className="pt-6 flex flex-wrap gap-1.5 font-mono text-xs">
            <button
              onClick={() => setSelectedDomainLetter("ALL")}
              className={`px-3 py-1 rounded transition-colors ${
                selectedDomainLetter === "ALL"
                  ? "bg-white text-black font-semibold"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              }`}
            >
              ALL (26)
            </button>
            {MASTER_TAXONOMY.map((dom) => (
              <button
                key={dom.letter}
                onClick={() => setSelectedDomainLetter(dom.letter)}
                className={`px-2.5 py-1 rounded transition-colors ${
                  selectedDomainLetter === dom.letter
                    ? "bg-white text-black font-semibold"
                    : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                }`}
                title={dom.name}
              >
                {dom.letter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Metric Cards Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Master Domains (A–Z)
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {summary.totalMasterDomains} Domains
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Cataloged Subdomains
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {summary.totalSubdomains} Sub-disciplines
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Cataloged Technology Names
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {summary.totalCatalogedTechnologies}+ Entries
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              18-Section Researched Articles
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {technologies.length} Verified
            </span>
          </div>
        </div>

        {/* Recommended Batch Alert Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0e0e] border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-glow">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-neutral-400 text-xs font-mono">
              <Sparkles className="w-4 h-4" />
              <span>CONTINUOUS EXPANSION &bull; NEXT RESEARCH BATCH #{nextBatch.batchNumber}</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl text-white">
              Domain {nextBatch.domainLetter}: {nextBatch.targetDomain} Expansion
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              Queued for full 18-part research documentation:{" "}
              <span className="text-neutral-200">{nextBatch.recommendedTechnologies.join(" • ")}</span>
            </p>
          </div>

          <Link
            href="/admin"
            className="shrink-0 px-6 py-2.5 rounded-full bg-white text-black font-mono text-xs uppercase font-semibold hover:bg-neutral-200 transition-colors"
          >
            Draft Entry in Admin &rarr;
          </Link>
        </div>

        {/* Search Filter input */}
        <div className="flex items-center bg-[#101010] border border-neutral-800 rounded-xl px-4 py-3 max-w-md">
          <Search className="w-4 h-4 text-neutral-500 mr-3 shrink-0" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search taxonomy disciplines, subdomains, or technologies..."
            className="w-full bg-transparent text-xs text-white placeholder-neutral-500 font-sans outline-none"
          />
        </div>

        {/* Master Domains Taxonomy Accordion Grid */}
        <div className="space-y-8">
          {filteredDomains.map((domain) => (
            <div
              key={domain.id}
              id={`domain-${domain.letter}`}
              className="p-6 sm:p-8 rounded-2xl bg-[#0c0c0c] border border-neutral-850 hover:border-neutral-700 transition-colors space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-850 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-full bg-neutral-900 border border-neutral-750 font-mono text-xs flex items-center justify-center text-white font-semibold">
                      {domain.letter}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl text-white font-medium">
                      {domain.name}
                    </h2>
                    {domain.specialFocus && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white text-black font-bold">
                        Specialized Hub
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-xs text-neutral-400 font-light">
                    {domain.description}
                  </p>
                </div>

                <div className="flex items-center space-x-3 text-xs font-mono">
                  {domain.id === "sports-technologies" ? (
                    <Link
                      href="/sports"
                      className="text-white hover:text-neutral-300 flex items-center space-x-1 underline underline-offset-4"
                    >
                      <span>Explore Sports Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <Link
                      href={`/technologies/${domain.id}`}
                      className="text-neutral-400 hover:text-white flex items-center space-x-1"
                    >
                      <span>View Domain Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Subdomains & Technology Registry Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {domain.subdomains.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-xl bg-[#111111] border border-neutral-800 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base text-white font-medium">
                        {sub.name}
                      </h4>
                      <span className="font-mono text-[10px] text-neutral-500">
                        {sub.technologiesToResearch.length} Entries
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-xs font-sans text-neutral-400">
                      {sub.technologiesToResearch.map((techName, tIdx) => (
                        <li key={tIdx} className="flex items-start">
                          <span className="text-neutral-600 mr-2 font-mono text-[10px]">•</span>
                          <span className="text-neutral-300">{techName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

