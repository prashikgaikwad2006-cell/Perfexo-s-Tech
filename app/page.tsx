"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
  History,
  Atom,
  Flame,
  Search,
  Trophy,
  Shield,
  Zap,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function HomePage() {
  const { domains, technologies, openSearch } = useTechContext();

  const featuredTech = technologies.slice(0, 4);
  const sportsTech = technologies.filter(
    (t: any) =>
      t.domainId === "sports-technologies" ||
      t.primaryDomainId === "sports-technologies" ||
      t.secondaryDomainIds?.includes("sports-technologies")
  );
  const historicalTech = technologies.filter(
    (t: any) => t.era === "Ancient" || t.era === "Medieval"
  );
  const emergingTech = technologies.filter(
    (t: any) => t.era === "Emerging" || t.era === "Digital"
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden border-b border-[#202020]">
        {/* Large Monochrome Earth from Space Background */}
        <div
          className="absolute inset-0 bg-cover bg-center filter grayscale contrast-140 brightness-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2400&q=85')",
          }}
        />

        {/* Sophisticated Luxury Atmospheric Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#050505_75%)]" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8 pt-12 pb-16">
          <div className="space-y-3">
            <span className="font-mono text-xs sm:text-sm tracking-[0.3em] text-neutral-400 uppercase inline-block">
              PERFEXO&apos;S TECH &bull; A GLOBAL TECHNOLOGY ENCYCLOPEDIA
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-white tracking-tight leading-[1.08] drop-shadow-md">
              The World of Technology, Explained.
            </h1>
          </div>

          <p className="max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg text-neutral-300 font-light leading-relaxed">
            Explore the technologies that shape our civilization. Understand how they
            work, why they exist, how they are made, where they are used, and what happens next.
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/technologies"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs tracking-[0.18em] uppercase font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Explore Technologies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/sports"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-neutral-900 border border-neutral-700 hover:border-white text-white font-mono text-xs tracking-[0.18em] uppercase transition-colors flex items-center justify-center space-x-2"
            >
              <span>Sports Technologies Hub</span>
              <Trophy className="w-4 h-4" />
            </Link>

            <Link
              href="/taxonomy"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-transparent border border-neutral-600 hover:border-white text-neutral-300 hover:text-white font-mono text-xs tracking-[0.18em] uppercase transition-colors flex items-center justify-center space-x-2"
            >
              <span>A–Z Master Taxonomy</span>
              <Layers className="w-4 h-4" />
            </Link>
          </div>

          {/* Quick Search Shortcut Bar */}
          <div className="pt-6 max-w-xl mx-auto">
            <button
              onClick={openSearch}
              className="w-full bg-[#111111]/80 hover:bg-[#181818] border border-neutral-800 hover:border-neutral-600 rounded-full px-5 py-3 flex items-center justify-between text-xs font-mono text-neutral-400 transition-all shadow-glow"
            >
              <span className="flex items-center space-x-3">
                <Search className="w-4 h-4 text-neutral-400" />
                <span className="text-neutral-400">Search technologies, sports sensors, or eras...</span>
              </span>
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-neutral-900 border border-neutral-700 rounded text-neutral-400">
                Ctrl + K
              </kbd>
            </button>
          </div>
        </div>

        {/* Founding Credit Pill */}
        <div className="absolute bottom-6 left-0 right-0 text-center font-mono text-[10px] tracking-[0.25em] text-neutral-500 uppercase">
          Created & Founded by Gaikwad Prashik &bull; Continuous Master Catalog
        </div>
      </section>

      {/* Special Spotlight: Domain E — Sports Technologies */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1b1b1b]">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest">
              <Trophy className="w-4 h-4" />
              <span>SPECIALIZED RESEARCH DOMAIN E</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
              Sports Technologies & Athletic Engineering
            </h2>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 max-w-2xl font-light">
              From Hawk-Eye optical ball-tracking in cricket and tennis to 500 Hz connected football sensors,
              smart willow bats, and Formula 1 kinetic energy recovery.
            </p>
          </div>
          <Link
            href="/sports"
            className="font-mono text-xs tracking-widest uppercase text-white hover:text-neutral-300 flex items-center space-x-2 border-b border-white pb-0.5"
          >
            <span>Explore Sports Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sportsTech.slice(0, 3).map((tech: any) => (
            <Link
              key={tech.slug}
              href={`/technologies/${tech.primaryDomainId || tech.domainId}/${tech.slug}`}
              className="group p-6 rounded-xl bg-[#0e0e0e] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all flex flex-col justify-between shadow-subtle-card hover:shadow-glow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                    {tech.subcategory}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">
                    TRL {tech.trlLevel || 9}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-neutral-100 transition-colors">
                  {tech.title}
                </h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed line-clamp-3">
                  {tech.simpleExplanation || tech.overview}
                </p>
              </div>

              <div className="pt-6 border-t border-neutral-850 mt-6 flex items-center justify-between text-xs font-mono text-neutral-400 group-hover:text-white">
                <span>View 18-Section Research</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Platform Overview & Scope Across Civilizations */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1b1b1b]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs tracking-[0.25em] text-neutral-500 uppercase">
              PLATFORM OVERVIEW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
              An Intellectual Compendium Across Every Field of Human Civilization
            </h2>
            <div className="w-16 h-[1px] bg-neutral-700 my-4" />
            <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
              PERFEXO&apos;S TECH is not merely a computer science platform. It documents technologies
              from every field of human activity: medicine, agriculture, sports, metallurgy, horology,
              forensics, construction, aerospace, and energy.
            </p>
            <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
              From Roman hydraulic pozzolana concrete and the Greek Antikythera astronomical computer
              to closed-cycle staged rocket propulsion, transformer neural networks, and magnetic
              fusion reactors — every technology is cataloged with 18-section scientific fidelity.
            </p>
            <div className="pt-2 flex items-center space-x-4">
              <Link
                href="/taxonomy"
                className="font-mono text-xs tracking-widest uppercase text-white hover:text-neutral-300 inline-flex items-center space-x-2 border-b border-white pb-0.5"
              >
                <span>Browse Master Taxonomy (A–Z)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 6 Epochs of Technology Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              {
                title: "Ancient",
                era: "Pre-500 CE",
                desc: "Pozzolanic concrete, geared astrolabes, Archimedes screws, aqueducts.",
              },
              {
                title: "Traditional",
                era: "500 – 1750 CE",
                desc: "Windmills, blast furnaces, movable type printing, navigational compass.",
              },
              {
                title: "Industrial",
                era: "1760 – 1900 CE",
                desc: "Steam turbines, Bessemer steel, internal combustion, electric dynamos.",
              },
              {
                title: "Modern",
                era: "1900 – 1990 CE",
                desc: "Superconducting MRI, liquid rocketry, semiconductor transistors, aviation.",
              },
              {
                title: "Digital",
                era: "1990 – Present",
                desc: "Transformers, global fiber optic grids, EUV photolithography, CRISPR.",
              },
              {
                title: "Future",
                era: "Frontier",
                desc: "Tokamak fusion, room-temp superconductors, deep space ion thrusters.",
              },
            ].map((epoch, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#0f0f0f] border border-[#222222] hover:border-neutral-600 transition-colors space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[9px] text-neutral-400 bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800">
                    {epoch.era}
                  </span>
                </div>
                <h4 className="font-serif text-base text-white group-hover:text-neutral-200">
                  {epoch.title}
                </h4>
                <p className="font-sans text-[11px] text-neutral-400 leading-relaxed">
                  {epoch.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1b1b1b]">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.25em] text-neutral-500 uppercase">
              PEER-REVIEWED RESEARCH
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal mt-1">
              Featured Encyclopedia Articles
            </h2>
          </div>
          <Link
            href="/technologies"
            className="font-mono text-xs tracking-widest uppercase text-neutral-300 hover:text-white flex items-center space-x-2"
          >
            <span>Browse Full Encyclopedia</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredTech.map((tech: any) => (
            <Link
              key={tech.slug}
              href={`/technologies/${tech.primaryDomainId || tech.domainId}/${tech.slug}`}
              className="group bg-[#0f0f0f] hover:bg-[#141414] border border-[#222222] hover:border-[#444444] rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between p-5 shadow-subtle-card hover:shadow-glow"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded">
                    {tech.era}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">
                    {tech.status}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-white group-hover:text-neutral-100 transition-colors">
                  {tech.title}
                </h3>
                <p className="font-sans text-[11px] text-neutral-400 leading-relaxed line-clamp-3">
                  {tech.simpleExplanation || tech.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-850 mt-4 flex items-center justify-between text-xs font-mono text-neutral-400 group-hover:text-white">
                <span className="truncate max-w-[140px]">{tech.primaryDomainName || tech.domainName}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Compare Banner */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl bg-[#0f0f0f] border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-glow">
          <div className="space-y-2 max-w-xl">
            <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              INTERACTIVE BENCHMARK TOOL
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">
              Side-by-Side Technology Comparison Matrix
            </h3>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light">
              Compare Solar PV vs Wind Turbines, MRI vs CT Scans, Electric Vehicles vs Hydrogen Fuel Cells,
              and Roman Concrete vs Portland Cement.
            </p>
          </div>
          <Link
            href="/compare"
            className="shrink-0 px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs tracking-widest uppercase font-semibold hover:bg-neutral-200 transition-colors"
          >
            Launch Comparison Tool &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
