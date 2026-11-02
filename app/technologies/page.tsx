"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  ChevronDown,
  ArrowRight,
  ArrowUp,
  Clock,
  Sparkles,
  Layers,
  X,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function TechnologiesPage() {
  const { domains } = useTechContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEra, setSelectedEra] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"domain" | "alpha" | "count">("domain");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [eraFilterOpen, setEraFilterOpen] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(9); // Initial 9 cards matching reference mockup

  const eraFilters = [
    { id: "ALL", label: "All Epochs & Eras" },
    { id: "Ancient", label: "Ancient & Classical" },
    { id: "Traditional", label: "Traditional & Medieval" },
    { id: "Industrial", label: "Industrial Age" },
    { id: "Modern", label: "Modern Engineering" },
    { id: "Digital", label: "Digital & Information" },
    { id: "Emerging", label: "Emerging & Frontier" },
  ];

  // Filter domains based on search query and era coverage
  const filteredDomains = domains.filter((dom) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      dom.name.toLowerCase().includes(q) ||
      dom.shortName.toLowerCase().includes(q) ||
      dom.description.toLowerCase().includes(q) ||
      dom.subcategories.some((sub) => sub.toLowerCase().includes(q));

    const matchesEra =
      selectedEra === "ALL" ||
      dom.eraCoverage.toLowerCase().includes(selectedEra.toLowerCase());

    return matchesQuery && matchesEra;
  });

  // Sort domains
  const sortedDomains = [...filteredDomains].sort((a, b) => {
    if (sortBy === "alpha") {
      return a.shortName.localeCompare(b.shortName);
    }
    if (sortBy === "count") {
      return b.articleCount - a.articleCount;
    }
    return parseInt(a.number, 10) - parseInt(b.number, 10);
  });

  const displayedDomains = sortedDomains.slice(0, visibleLimit);
  const isExpanded = visibleLimit >= sortedDomains.length;

  const getSortLabel = () => {
    if (sortBy === "alpha") return "Alphabetical (A - Z)";
    if (sortBy === "count") return "Article Count";
    return "Domain";
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      {/* 
        Upper-Right Atmospheric Earth Graphic from Space 
        Curving atmospheric rim matching the reference mockup
      */}
      <div className="absolute top-0 right-0 w-[550px] sm:w-[750px] lg:w-[980px] h-[380px] sm:h-[480px] lg:h-[620px] pointer-events-none select-none z-0 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-no-repeat bg-right-top filter grayscale contrast-125 brightness-95 opacity-55"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85')",
            maskImage:
              "radial-gradient(circle at 82% 28%, black 48%, rgba(0,0,0,0.6) 65%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(circle at 82% 28%, black 48%, rgba(0,0,0,0.6) 65%, transparent 80%)",
          }}
        />
        {/* Soft atmospheric gradient sheen */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        {/* Kicker / Breadcrumb */}
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">TECHNOLOGIES</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-white mb-5 leading-tight">
          Select Technologies to Explore
        </h1>

        {/* Subtitle with vertical white/grey line */}
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 max-w-2xl mb-8">
          <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 font-light leading-relaxed">
            Browse through systematically organized technology domains and discover
            <br className="hidden sm:inline" />
            how they work, where they are used, how they are made, and their impact on our world.
          </p>
        </div>

        {/* Search & Sort Controls Bar matching the exact mockup layout */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-6">
          {/* Search Box */}
          <div className="relative flex-1">
            <div className="relative flex items-center bg-[#0d0d0d] border border-[#262626] focus-within:border-neutral-400 rounded-lg px-4 py-3 transition-colors shadow-inner">
              <Search className="w-4 h-4 text-neutral-400 mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search a technology, system or domain..."
                className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-neutral-500 font-sans outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-xs font-mono text-neutral-400 hover:text-white ml-2 p-1"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Sort & Filter Controls */}
          <div className="relative shrink-0 flex items-center space-x-2.5">
            {/* Optional Era Filter Toggle Pill */}
            <button
              onClick={() => setEraFilterOpen(!eraFilterOpen)}
              className={`flex items-center space-x-1.5 px-3.5 py-3 rounded-lg border text-xs font-mono transition-colors ${selectedEra !== "ALL" || eraFilterOpen
                  ? "bg-neutral-800 border-neutral-500 text-white"
                  : "bg-[#0d0d0d] border-[#262626] text-neutral-400 hover:text-white hover:border-neutral-600"
                }`}
              title="Filter by Civilization Era"
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {selectedEra === "ALL" ? "Era Filter" : selectedEra}
              </span>
            </button>

            {/* Sort by: Domain Dropdown Button matching Mockup */}
            <div className="relative">
              <button
                onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
                className="flex items-center space-x-2 bg-[#0d0d0d] border border-[#262626] hover:border-neutral-500 rounded-lg px-4 py-3 text-xs sm:text-[13px] font-sans text-neutral-300 hover:text-white transition-colors"
              >
                <Filter className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>Sort by: {getSortLabel()}</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 ml-1 shrink-0" />
              </button>

              {/* Dropdown Menu */}
              {sortDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-52 bg-[#121212] border border-[#303030] rounded-lg shadow-2xl py-1 z-50 text-xs font-mono"
                  onMouseLeave={() => setSortDropdownOpen(false)}
                >
                  <button
                    onClick={() => {
                      setSortBy("domain");
                      setSortDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-[#1f1f1f] transition-colors flex items-center justify-between ${sortBy === "domain" ? "text-white font-semibold" : "text-neutral-400"
                      }`}
                  >
                    <span>Domain (01 - 25)</span>
                    {sortBy === "domain" && <span>✓</span>}
                  </button>
                  <button
                    onClick={() => {
                      setSortBy("alpha");
                      setSortDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-[#1f1f1f] transition-colors flex items-center justify-between ${sortBy === "alpha" ? "text-white font-semibold" : "text-neutral-400"
                      }`}
                  >
                    <span>Alphabetical (A - Z)</span>
                    {sortBy === "alpha" && <span>✓</span>}
                  </button>
                  <button
                    onClick={() => {
                      setSortBy("count");
                      setSortDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 hover:bg-[#1f1f1f] transition-colors flex items-center justify-between ${sortBy === "count" ? "text-white font-semibold" : "text-neutral-400"
                      }`}
                  >
                    <span>Article Count</span>
                    {sortBy === "count" && <span>✓</span>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Era Filter Pills Bar */}
        {eraFilterOpen && (
          <div className="mb-6 p-3 bg-[#0d0d0d] border border-neutral-800 rounded-lg flex items-center space-x-2 overflow-x-auto scrollbar-none text-xs font-mono animate-fadeIn">
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest shrink-0 mr-1 flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" /> Epoch:
            </span>
            {eraFilters.map((era) => (
              <button
                key={era.id}
                onClick={() => setSelectedEra(era.id)}
                className={`px-3 py-1.5 rounded-full shrink-0 transition-colors ${selectedEra === era.id
                    ? "bg-white text-black font-semibold"
                    : "bg-[#161616] text-neutral-400 hover:text-white border border-neutral-800"
                  }`}
              >
                {era.label}
              </button>
            ))}
          </div>
        )}

        {/* 
          3-Column Desktop Grid matching the Reference Mockup exactly:
          9 cards initially, each with number, serif title, description + arrow, and monochrome imagery
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5">
          {displayedDomains.map((dom) => (
            <Link
              key={dom.id}
              id={dom.id}
              href={`/technologies/${dom.id}`}
              className="group relative bg-[#0f0f0f] hover:bg-[#141414] border border-[#242424] hover:border-neutral-500 rounded-lg overflow-hidden transition-all duration-300 flex flex-row h-[142px] sm:h-[150px] shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.06)]"
            >
              {/* Left Content Column (~58% width) */}
              <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between z-10 min-w-0 pr-2">
                <div>
                  {/* Number tag */}
                  <span className="font-mono text-[11px] text-neutral-400 tracking-widest block mb-1">
                    {dom.number} /
                  </span>
                  {/* Serif Title */}
                  <h2 className="font-serif text-[17px] sm:text-[18px] lg:text-[19px] font-normal text-white group-hover:text-neutral-100 transition-colors leading-snug truncate">
                    {dom.shortName}
                  </h2>
                </div>

                {/* Subtitle with Inline Arrow matching the Mockup */}
                <p className="text-[11px] sm:text-[12px] text-neutral-400 font-sans line-clamp-2 leading-relaxed">
                  {dom.description}
                  <span className="inline-block ml-1.5 text-neutral-300 group-hover:text-white group-hover:translate-x-1 transition-transform font-sans">
                    →
                  </span>
                </p>
              </div>

              {/* Right Photographic Column (~42% width) */}
              <div className="relative w-[40%] sm:w-[42%] h-full shrink-0 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center filter grayscale contrast-130 brightness-90 group-hover:scale-105 group-hover:contrast-140 transition-transform duration-500"
                  style={{ backgroundImage: `url('${dom.imageUrl}')` }}
                />
                {/* Gradient fade to seamlessly blend into card background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-[#0f0f0f]/35 to-transparent group-hover:from-[#141414] transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/40 via-transparent to-transparent" />
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {displayedDomains.length === 0 && (
          <div className="py-20 text-center border border-dashed border-neutral-800 rounded-lg">
            <p className="font-mono text-sm text-neutral-400">
              No technology domains matched your query &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedEra("ALL");
              }}
              className="mt-4 px-4 py-2 text-xs font-mono text-white bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* 
          Bottom Expand / More Domains Navigation matching Reference Mockup:
          ── MORE TECHNOLOGY DOMAINS                           VIEW ALL CATEGORIES →
        */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-400 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <span className="w-8 h-[1px] bg-neutral-500 inline-block" />
            <span className="text-neutral-300 tracking-[0.2em] uppercase text-[11px] sm:text-xs">
              MORE TECHNOLOGY DOMAINS
            </span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-500 text-[11px]">
              Showing {displayedDomains.length} of {domains.length} Domains
            </span>
          </div>

          <div>
            {!isExpanded ? (
              <button
                onClick={() => setVisibleLimit(domains.length)}
                className="group flex items-center space-x-2 text-white hover:text-neutral-300 font-mono tracking-[0.2em] uppercase text-[11px] sm:text-xs transition-colors"
              >
                <span>VIEW ALL CATEGORIES</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={() => setVisibleLimit(9)}
                className="group flex items-center space-x-2 text-neutral-400 hover:text-white font-mono tracking-[0.2em] uppercase text-[11px] sm:text-xs transition-colors"
              >
                <span>COLLAPSE TO INITIAL VIEW</span>
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Domain Index Grid for fast jump access */}
        <div className="mt-14 bg-[#0a0a0a] border border-[#202020] rounded-lg p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="font-serif text-base sm:text-lg text-white font-normal">
                Master Technology Taxonomy Index
              </h3>
              <p className="font-mono text-[11px] text-neutral-400">
                Direct access to all 25 fundamental engineering and scientific domains
              </p>
            </div>
            <Link
              href="/taxonomy"
              className="font-mono text-xs text-neutral-400 hover:text-white flex items-center space-x-1 transition-colors self-start sm:self-auto"
            >
              <span>View Full Taxonomy Tracker (Domains A–Z)</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 text-xs font-mono">
            {domains.map((dom) => (
              <Link
                key={dom.id}
                href={`/technologies/${dom.id}`}
                className="p-2.5 rounded bg-[#101010] hover:bg-[#181818] border border-[#222222] hover:border-neutral-600 text-neutral-300 hover:text-white transition-all flex items-center justify-between group"
              >
                <span className="truncate pr-1">
                  {dom.number}. {dom.shortName}
                </span>
                <ArrowRight className="w-3 h-3 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
