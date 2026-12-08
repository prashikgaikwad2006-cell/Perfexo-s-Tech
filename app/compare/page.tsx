"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeftRight, CheckCircle2, AlertTriangle, ArrowRight, Layers, DollarSign, Shield } from "lucide-react";
import { useTechContext } from "@/context/TechContext";
import { TechnologyArticle } from "@/data/technologies";

export default function ComparePage() {
  const { technologies } = useTechContext();

  // Pre-configured comparison presets
  const presets = [
    {
      label: "MRI vs CT Scan",
      slugA: "magnetic-resonance-imaging",
      slugB: "computed-tomography-ct-scan",
    },
    {
      label: "Solar PV vs Wind Turbines",
      slugA: "photovoltaic-solar-cell",
      slugB: "wind-turbine-generator",
    },
    {
      label: "Pozzolanic Concrete vs Modern Structures",
      slugA: "pozzolanic-roman-concrete",
      slugB: "post-tensioned-reinforced-concrete-superstructures",
    },
    {
      label: "Staged Combustion vs AI Computing",
      slugA: "staged-combustion-rocket-engine",
      slugB: "deep-learning-transformers",
    },
  ];

  const [selectedSlugA, setSelectedSlugA] = useState<string>("magnetic-resonance-imaging");
  const [selectedSlugB, setSelectedSlugB] = useState<string>("computed-tomography-ct-scan");

  const techA = technologies.find((t) => t.slug === selectedSlugA) || technologies[0];
  const techB = technologies.find((t) => t.slug === selectedSlugB) || technologies[1];

  const applyPreset = (slugA: string, slugB: string) => {
    setSelectedSlugA(slugA);
    setSelectedSlugB(slugB);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>COMPARATIVE ENGINEERING ANALYSIS</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            Technology Comparison Matrix
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
            Side-by-side evaluation of competing and contrasting technological systems:
            working principles, engineering components, costs, safety, and physical limits.
          </p>

          {/* Preset Buttons */}
          <div className="pt-4 flex flex-wrap gap-2">
            <span className="font-mono text-xs text-neutral-500 self-center mr-2">
              Presets:
            </span>
            {presets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => applyPreset(preset.slugA, preset.slugB)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors border ${
                  selectedSlugA === preset.slugA && selectedSlugB === preset.slugB
                    ? "bg-white text-black border-white font-medium"
                    : "bg-[#101010] border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Technology Selectors Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10 border-b border-neutral-800">
          {/* Tech A Selector */}
          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400">
                PRIMARY SYSTEM [A]
              </span>
              <span className="font-mono text-xs text-neutral-500">
                {techA.domainName}
              </span>
            </div>
            <select
              value={selectedSlugA}
              onChange={(e) => setSelectedSlugA(e.target.value)}
              aria-label="Select primary technology system A"
              className="w-full bg-[#181818] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm font-serif text-white outline-none cursor-pointer"
            >
              {technologies.map((t) => (
                <option key={t.slug} value={t.slug} className="bg-neutral-900 text-white">
                  {t.title} ({t.era})
                </option>
              ))}
            </select>
            <p className="font-sans text-xs text-neutral-400 line-clamp-2">
              {techA.tagline}
            </p>
          </div>

          {/* Tech B Selector */}
          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest uppercase text-neutral-400">
                COMPARATIVE SYSTEM [B]
              </span>
              <span className="font-mono text-xs text-neutral-500">
                {techB.domainName}
              </span>
            </div>
            <select
              value={selectedSlugB}
              onChange={(e) => setSelectedSlugB(e.target.value)}
              aria-label="Select comparative technology system B"
              className="w-full bg-[#181818] border border-neutral-700 rounded-lg px-4 py-2.5 text-sm font-serif text-white outline-none cursor-pointer"
            >
              {technologies.map((t) => (
                <option key={t.slug} value={t.slug} className="bg-neutral-900 text-white">
                  {t.title} ({t.era})
                </option>
              ))}
            </select>
            <p className="font-sans text-xs text-neutral-400 line-clamp-2">
              {techB.tagline}
            </p>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="pt-10 space-y-12">
          {/* Row 1: Formal Definition & Taxonomy */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              01 &bull; Taxonomy & Definition
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-2">
                <span className="font-serif text-lg text-white font-medium block">
                  {techA.title}
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {techA.definition}
                </p>
                <div className="pt-2 text-xs font-mono text-neutral-500">
                  Era: {techA.era} &bull; Status: {techA.status} &bull; Level: {techA.difficulty}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-2">
                <span className="font-serif text-lg text-white font-medium block">
                  {techB.title}
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {techB.definition}
                </p>
                <div className="pt-2 text-xs font-mono text-neutral-500">
                  Era: {techB.era} &bull; Status: {techB.status} &bull; Level: {techB.difficulty}
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Scientific Principles */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              02 &bull; Core Scientific Mechanism
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white">
                  Governing Physical Principles
                </h4>
                <div className="space-y-2">
                  {techA.scientificPrinciples.slice(0, 2).map((p, i) => (
                    <div key={i} className="text-xs font-sans text-neutral-400">
                      <strong className="text-white block font-serif">{p.principle}</strong>
                      <span className="leading-relaxed">{p.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white">
                  Governing Physical Principles
                </h4>
                <div className="space-y-2">
                  {techB.scientificPrinciples.slice(0, 2).map((p, i) => (
                    <div key={i} className="text-xs font-sans text-neutral-400">
                      <strong className="text-white block font-serif">{p.principle}</strong>
                      <span className="leading-relaxed">{p.explanation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Key Specifications & Metrics */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              03 &bull; Key Performance Metrics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[#111111] border border-neutral-800 grid grid-cols-2 gap-3">
                {techA.quickStats.map((s, idx) => (
                  <div key={idx} className="p-3 rounded bg-black/40 border border-neutral-850">
                    <span className="font-mono text-[10px] text-neutral-500 block uppercase">
                      {s.label}
                    </span>
                    <span className="font-serif text-sm text-white font-medium">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#111111] border border-neutral-800 grid grid-cols-2 gap-3">
                {techB.quickStats.map((s, idx) => (
                  <div key={idx} className="p-3 rounded bg-black/40 border border-neutral-850">
                    <span className="font-mono text-[10px] text-neutral-500 block uppercase">
                      {s.label}
                    </span>
                    <span className="font-serif text-sm text-white font-medium">
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 4: Advantages Comparison */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              04 &bull; Inherent Advantages
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-neutral-400 mr-2" />
                  {techA.title} Advantages
                </h4>
                <ul className="space-y-2 text-xs font-sans text-neutral-300">
                  {techA.advantages.map((adv, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 mr-2.5 shrink-0" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-neutral-400 mr-2" />
                  {techB.title} Advantages
                </h4>
                <ul className="space-y-2 text-xs font-sans text-neutral-300">
                  {techB.advantages.map((adv, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 mr-2.5 shrink-0" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Row 5: Limitations & Disadvantages */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              05 &bull; Critical Limitations & Costs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white flex items-center">
                  <AlertTriangle className="w-4 h-4 text-neutral-500 mr-2" />
                  {techA.title} Limitations
                </h4>
                <ul className="space-y-2 text-xs font-sans text-neutral-400">
                  {techA.limitations.map((lim, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 mt-1.5 mr-2.5 shrink-0" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 text-xs font-sans text-neutral-400 border-t border-neutral-850">
                  <span className="font-mono text-[10px] text-neutral-500 block uppercase">
                    Economic Model:
                  </span>
                  {techA.economicConsiderations}
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-3">
                <h4 className="font-serif text-base text-white flex items-center">
                  <AlertTriangle className="w-4 h-4 text-neutral-500 mr-2" />
                  {techB.title} Limitations
                </h4>
                <ul className="space-y-2 text-xs font-sans text-neutral-400">
                  {techB.limitations.map((lim, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 mt-1.5 mr-2.5 shrink-0" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 text-xs font-sans text-neutral-400 border-t border-neutral-850">
                  <span className="font-mono text-[10px] text-neutral-500 block uppercase">
                    Economic Model:
                  </span>
                  {techB.economicConsiderations}
                </div>
              </div>
            </div>
          </div>

          {/* Links to Full Documentation */}
          <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href={`/technologies/${techA.domainId}/${techA.slug}`}
              className="font-mono text-xs text-white hover:text-neutral-300 inline-flex items-center space-x-2 border-b border-white pb-0.5"
            >
              <span>Explore {techA.title} Full 30-Section Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href={`/technologies/${techB.domainId}/${techB.slug}`}
              className="font-mono text-xs text-white hover:text-neutral-300 inline-flex items-center space-x-2 border-b border-white pb-0.5"
            >
              <span>Explore {techB.title} Full 30-Section Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

