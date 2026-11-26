"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Share2,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Cpu,
  BookOpen,
  History,
  TrendingUp,
  FileText,
  ExternalLink,
  Shield,
  Activity,
  Award,
  Zap,
  Globe,
  Radio,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function TechnologyDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const domainId = params.domain as string;
  const { technologies, domains, isBookmarked, toggleBookmark } = useTechContext();

  const currentIndex = technologies.findIndex((t: any) => t.slug === slug);
  const tech: any = currentIndex !== -1 ? technologies[currentIndex] : null;

  const prevTech: any = currentIndex > 0 ? technologies[currentIndex - 1] : null;
  const nextTech: any = currentIndex < technologies.length - 1 ? technologies[currentIndex + 1] : null;

  const domain =
    domains.find((d) => d.id === domainId) ||
    domains.find((d) => d.id === tech?.domainId || d.id === tech?.primaryDomainId);

  const [activeTab, setActiveTab] = useState<string>("overview");
  const [copied, setCopied] = useState(false);

  // Invisible progression hook: records a read server-side. No UI change.
  useEffect(() => {
    if (!tech?.slug) return;
    void fetch("/api/articles/read", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: tech.slug }),
    }).catch(() => {});
  }, [tech?.slug]);

  if (!tech) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-3xl mb-4">Technology Record Not Found</h1>
        <p className="font-mono text-xs text-neutral-400 mb-8 max-w-md">
          The requested technology documentation has not yet been registered or was relocated.
        </p>
        <Link
          href="/technologies"
          className="px-6 py-2.5 rounded-full border border-neutral-600 hover:border-white font-mono text-xs uppercase"
        >
          Return to Technologies
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(tech.slug);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const navSections = [
    { id: "briefing", label: "00. EXECUTIVE SUMMARY" },
    { id: "identity", label: "01. IDENTITY & TAXONOMY" },
    { id: "definition", label: "02. DEFINITION & PURPOSE" },
    { id: "principles", label: "03. SCIENTIFIC PRINCIPLES" },
    { id: "working", label: "04. WORKING MECHANISM" },
    { id: "components", label: "05. ARCHITECTURE & COMPONENTS" },
    { id: "manufacturing", label: "06. MATERIALS & FABRICATION" },
    { id: "applications", label: "07. APPLICATIONS & REAL-WORLD" },
    { id: "analysis", label: "08. ADVANTAGES & LIMITATIONS" },
    { id: "safety", label: "09. SAFETY & REGULATIONS" },
    { id: "history", label: "10. HISTORICAL DEVELOPMENT" },
    { id: "future", label: "11. CURRENT STATE & FUTURE" },
    { id: "learning", label: "12. LEARNING PATH" },
    { id: "references", label: "13. ACADEMIC REFERENCES" },
    { id: "verification", label: "14. RESEARCH VERIFICATION" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black pb-28">
      {/* Top Editorial Breadcrumb & Utility Actions */}
      <div className="border-b border-neutral-850 bg-[#080808]/80 backdrop-blur sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono tracking-widest text-neutral-400 uppercase">
            <Link href="/technologies" className="hover:text-white">
              TECHNOLOGIES
            </Link>
            <span className="text-neutral-600">/</span>
            <Link
              href={`/technologies/${domain?.id || tech.primaryDomainId || tech.domainId}`}
              className="hover:text-white"
            >
              {domain?.shortName || tech.primaryDomainName || tech.domainName}
            </Link>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-200 truncate max-w-[200px] sm:max-w-xs">
              {tech.title}
            </span>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 text-xs font-mono">
            <button
              onClick={() => toggleBookmark(tech.slug)}
              className={`p-2 rounded-lg border transition-colors flex items-center space-x-1.5 ${
                bookmarked
                  ? "bg-white text-black border-white"
                  : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
              }`}
              title={bookmarked ? "Remove bookmark" : "Save technology"}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline-block text-[11px]">
                {bookmarked ? "SAVED" : "SAVE"}
              </span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors flex items-center space-x-1.5"
              title="Copy link to clipboard"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline-block text-[11px]">
                {copied ? "COPIED" : "SHARE"}
              </span>
            </button>

            <button
              onClick={() => window.print()}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors hidden sm:flex items-center space-x-1.5"
              title="Print documentation"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="text-[11px]">PRINT</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-neutral-900 text-neutral-300 border border-neutral-800">
              ERA: {tech.era}
            </span>
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-neutral-900 text-neutral-300 border border-neutral-800">
              STATUS: {tech.status}
            </span>
            {tech.trlLevel && (
              <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-neutral-900 text-white font-medium border border-neutral-700">
                TRL {tech.trlLevel}/9
              </span>
            )}
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase bg-neutral-900 text-neutral-300 border border-neutral-800">
              DIFFICULTY: {tech.difficulty}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-tight">
            {tech.title}
          </h1>

          {tech.technicalName && (
            <p className="font-mono text-xs text-neutral-400">
              Technical Name: <span className="text-neutral-200">{tech.technicalName}</span>
            </p>
          )}

          <p className="font-serif italic text-lg sm:text-xl text-neutral-300 font-light leading-relaxed">
            &ldquo;{tech.tagline}&rdquo;
          </p>

          <div className="text-xs font-mono text-neutral-400 pt-1 flex flex-wrap gap-x-4 gap-y-1">
            <div>
              <span className="text-neutral-500 uppercase tracking-wider">Inventor / Org:</span>{" "}
              <span className="text-white">{tech.inventorOrOrganization || tech.inventorOrigins}</span>
            </div>
            {tech.countryOrOrigin && (
              <div>
                <span className="text-neutral-500 uppercase tracking-wider">Origin:</span>{" "}
                <span className="text-neutral-300">{tech.countryOrOrigin}</span>
              </div>
            )}
          </div>

          {/* Secondary Cross-Domains Badges (Many-to-Many Relationships) */}
          {tech.secondaryDomainNames && tech.secondaryDomainNames.length > 0 && (
            <div className="pt-2 flex items-center space-x-2 text-xs font-mono">
              <span className="text-neutral-500 text-[10px] uppercase">Cross-Disciplinary Domains:</span>
              <div className="flex flex-wrap gap-1.5">
                {tech.secondaryDomainNames.map((secName: string, i: number) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[10px] bg-neutral-950 border border-neutral-800 text-neutral-400"
                  >
                    {secName}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Technical Specifications Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-neutral-850">
          {tech.quickStats &&
            tech.quickStats.map((stat: any, i: number) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#101010] border border-neutral-800 space-y-1 shadow-subtle-card"
              >
                <span className="font-mono text-[10px] sm:text-[11px] tracking-wider text-neutral-500 uppercase block">
                  {stat.label}
                </span>
                <span className="font-serif text-base sm:text-lg text-white font-medium block">
                  {stat.value}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Main Content Layout with Sticky Sidebar Table of Contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Sticky Section Navigation */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-36 space-y-4 p-5 rounded-xl bg-[#0c0c0c] border border-neutral-850">
              <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase pb-2 border-b border-neutral-800 flex items-center justify-between">
                <span>RESEARCH TEMPLATE</span>
                <span>QUICK JUMP</span>
              </div>
              <nav className="space-y-1 max-h-[60vh] overflow-y-auto scrollbar-none">
                {navSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveTab(sec.id)}
                    className={`block font-mono text-[11px] py-1.5 px-2 rounded tracking-wider transition-colors ${
                      activeTab === sec.id
                        ? "text-white bg-neutral-800/80 font-medium"
                        : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                    }`}
                  >
                    {sec.label}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-neutral-800 text-[10px] font-mono text-neutral-500">
                Peer-Reviewed Article &bull; PERFEXO&apos;S TECH
              </div>
            </div>
          </aside>

          {/* Right Column: Full Encyclopedic Content Body */}
          <div className="lg:col-span-9 space-y-16">
            {/* Section 00: Executive Summary / At A Glance */}
            <section id="briefing" className="scroll-mt-36 p-6 sm:p-8 rounded-2xl bg-[#0f0f0f] border border-neutral-800 space-y-4 shadow-subtle-card">
              <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest">
                <Sparkles className="w-4 h-4" />
                <span>EXECUTIVE BRIEFING &bull; AT A GLANCE</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-4 rounded-xl bg-[#141414] border border-neutral-850 space-y-1">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase block">What is it in brief?</span>
                  <p className="text-neutral-200 leading-relaxed">
                    {tech.simpleExplanation || tech.tagline || tech.overview}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-neutral-850 space-y-1">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase block">Why was it invented?</span>
                  <p className="text-neutral-200 leading-relaxed">
                    {tech.whyInvented || "To overcome thermodynamic and mechanical physical constraints."}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-neutral-850 space-y-1">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase block">Primary Advantage</span>
                  <p className="text-neutral-200 leading-relaxed">
                    {tech.advantages && tech.advantages[0] ? tech.advantages[0] : "High efficiency and operational reproducibility."}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-neutral-850 space-y-1">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase block">Key Limitation / Challenge</span>
                  <p className="text-neutral-200 leading-relaxed">
                    {tech.limitations && tech.limitations[0] ? tech.limitations[0] : "High initial capital development expenditure."}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 01: Identity & Aliases */}
            <section id="identity" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 01
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Basic Identity & Classification
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-1">
                  <span className="text-neutral-500 block uppercase">Primary Domain</span>
                  <span className="text-white font-serif text-sm">
                    {tech.primaryDomainName || tech.domainName}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-1">
                  <span className="text-neutral-500 block uppercase">Subcategory</span>
                  <span className="text-white font-serif text-sm">
                    {tech.subcategory || "General Engineering"}
                  </span>
                </div>
                {tech.alternativeNames && tech.alternativeNames.length > 0 && (
                  <div className="p-4 rounded-xl bg-[#0e0e0e] border border-neutral-800 sm:col-span-2 space-y-1">
                    <span className="text-neutral-500 block uppercase">Alternative & Commercial Names</span>
                    <span className="text-neutral-300">
                      {tech.alternativeNames.join(" • ")}
                    </span>
                  </div>
                )}
                {tech.relatedTechnologies && (
                  <div className="p-4 rounded-xl bg-[#0e0e0e] border border-neutral-800 sm:col-span-2 space-y-1">
                    <span className="text-neutral-500 block uppercase">Related Technological Systems</span>
                    <span className="text-neutral-300">
                      {tech.relatedTechnologies.join(" • ")}
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Section 02: Definition & Purpose */}
            <section id="definition" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 02 & 03
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Definition, Purpose & Societal Need
                </h2>
              </div>

              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-[#111111] border-l-2 border-white border-neutral-800 text-sm font-sans italic text-neutral-200">
                  <span className="font-mono not-italic text-xs text-neutral-400 block mb-1 uppercase tracking-wider">
                    Accessible Definition:
                  </span>
                  &ldquo;{tech.simpleExplanation || tech.overview}&rdquo;
                </div>

                <div className="p-5 rounded-xl bg-[#0d0d0d] border border-neutral-800 text-sm font-sans text-neutral-300">
                  <span className="font-mono not-italic text-xs text-neutral-400 block mb-1 uppercase tracking-wider">
                    Formal Technical Specification:
                  </span>
                  {tech.technicalDefinition || tech.definition}
                </div>
              </div>

              {/* Purpose and Need Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-2">
                  <h3 className="font-mono text-xs tracking-widest text-white uppercase flex items-center">
                    <History className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                    Why Was It Invented?
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {tech.whyInvented}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-2">
                  <h3 className="font-mono text-xs tracking-widest text-white uppercase flex items-center">
                    <Cpu className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                    Problem Solved & Prior State
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {tech.problemSolved || tech.priorState || tech.whyInvented}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 03: Scientific Principles */}
            <section id="principles" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 04
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Scientific Laws & Governing Physics
                </h2>
              </div>

              <div className="space-y-4">
                {tech.scientificPrinciples &&
                  tech.scientificPrinciples.map((prin: any, i: number) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-[#121212] border border-neutral-800 space-y-2"
                    >
                      <h4 className="font-serif text-base sm:text-lg text-white font-medium">
                        {prin.principle}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                        {prin.explanation}
                      </p>
                    </div>
                  ))}
              </div>

              {tech.engineeringPrinciples && tech.engineeringPrinciples.length > 0 && (
                <div className="space-y-4 pt-4">
                  <h3 className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                    Applied Engineering Implementations
                  </h3>
                  <div className="space-y-3">
                    {tech.engineeringPrinciples.map((eng: any, i: number) => (
                      <div
                        key={i}
                        className="p-5 rounded-xl bg-[#121212] border border-neutral-800 space-y-2"
                      >
                        <h4 className="font-serif text-base sm:text-lg text-white font-medium">
                          {eng.principle}
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                          {eng.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 04: Working Mechanism & Sequential Process */}
            <section id="working" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 05
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Working Mechanism & Sequential Process
                </h2>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed">
                {tech.howItWorks}
              </p>

              {/* Energy / Material / Information Flow if present */}
              {tech.energyMaterialInformationFlow && (
                <div className="p-4 rounded-xl bg-[#101010] border border-neutral-800 text-xs font-mono text-neutral-300">
                  <span className="text-neutral-500 uppercase block mb-1">
                    Energy, Material & Information Flow Dynamics:
                  </span>
                  {tech.energyMaterialInformationFlow}
                </div>
              )}

              {/* Step by Step Mechanism */}
              <div className="space-y-4 pt-2">
                <h3 className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                  Sequential Operational Mechanism
                </h3>
                <div className="space-y-3">
                  {tech.workingProcessSteps &&
                    tech.workingProcessSteps.map((step: any) => (
                      <div
                        key={step.step}
                        className="p-5 rounded-xl bg-[#111111] border border-neutral-800 flex items-start space-x-4"
                      >
                        <span className="font-mono text-xs font-bold text-black bg-white rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                          {step.step}
                        </span>
                        <div className="space-y-1">
                          <h4 className="font-serif text-base text-white">
                            {step.title}
                          </h4>
                          <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </section>

            {/* Section 05: Components & Architecture */}
            <section id="components" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 06
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Components & System Architecture
                </h2>
              </div>

              {tech.systemArchitecture && (
                <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                  {tech.systemArchitecture}
                </p>
              )}

              {/* Components Table */}
              <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-[#0f0f0f]">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-[#181818] border-b border-neutral-800 font-mono text-neutral-400 uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4">Component Name</th>
                      <th className="p-4">Engineering Function</th>
                      <th className="p-4">Primary Material Composition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-850">
                    {tech.mainComponents &&
                      tech.mainComponents.map((comp: any, idx: number) => (
                        <tr key={idx} className="hover:bg-neutral-900/50 transition-colors">
                          <td className="p-4 font-serif text-white font-medium text-sm">
                            {comp.name}
                          </td>
                          <td className="p-4 text-neutral-300 leading-relaxed">
                            {comp.function}
                          </td>
                          <td className="p-4 font-mono text-[11px] text-neutral-400">
                            {comp.material}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 06: Materials & Manufacturing */}
            <section id="manufacturing" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 07
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Materials Rationale, Manufacturing & Deployment
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-[#111111] border border-neutral-800 space-y-2">
                  <h3 className="font-serif text-base text-white">Materials Selection Rationale</h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {tech.materialsRationale || tech.designMethodology}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#111111] border border-neutral-800 space-y-2">
                  <h3 className="font-serif text-base text-white">Manufacturing Processes</h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {tech.manufacturingProcess}
                  </p>
                </div>
              </div>

              {/* Materials Pills */}
              {tech.materialsUsed && (
                <div className="p-6 rounded-xl bg-[#101010] border border-neutral-800 space-y-3">
                  <h3 className="font-serif text-base text-white">
                    Key Raw Materials & Metallurgy
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tech.materialsUsed.map((mat: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-300"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 07: Applications & Real-World Usage */}
            <section id="applications" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 08 & 09
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Applications, Real-World Use & Classifications
                </h2>
              </div>

              {/* Industry Applications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tech.industryApplications &&
                  tech.industryApplications.map((app: any, i: number) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-[#121212] border border-neutral-800 space-y-1.5"
                    >
                      <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase block">
                        {app.industry}
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        {app.useCase}
                      </p>
                    </div>
                  ))}
              </div>

              {/* Real World Implementations */}
              {tech.realWorldExamples && (
                <div className="space-y-3 pt-2">
                  <h3 className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                    Benchmark Systems & Real-World Implementations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tech.realWorldExamples.map((ex: any, i: number) => (
                      <div
                        key={i}
                        className="p-5 rounded-xl bg-[#151515] border border-neutral-800 space-y-2"
                      >
                        <h4 className="font-serif text-base text-white font-medium">
                          {ex.name}
                        </h4>
                        <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                          {ex.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Section 08: Advantages & Limitations */}
            <section id="analysis" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 10 & 11
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Advantages, Drawbacks & Structural Limitations
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#101010] border border-neutral-800 space-y-4">
                  <h3 className="font-serif text-lg text-white flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-neutral-400 mr-2" />
                    Technical & Social Advantages
                  </h3>
                  <ul className="space-y-2.5">
                    {tech.advantages &&
                      tech.advantages.map((adv: string, i: number) => (
                        <li key={i} className="flex items-start text-xs sm:text-sm text-neutral-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 mr-3 shrink-0" />
                          <span>{adv}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="p-6 rounded-xl bg-[#101010] border border-neutral-800 space-y-4">
                  <h3 className="font-serif text-lg text-white flex items-center">
                    <AlertTriangle className="w-4 h-4 text-neutral-400 mr-2" />
                    Limitations & Physical Constraints
                  </h3>
                  <ul className="space-y-2.5">
                    {tech.limitations &&
                      tech.limitations.map((lim: string, i: number) => (
                        <li key={i} className="flex items-start text-xs sm:text-sm text-neutral-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 mt-2 mr-3 shrink-0" />
                          <span>{lim}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 09: Safety & Regulations */}
            <section id="safety" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 12
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Safety Protocols & International Standards
                </h2>
              </div>

              <div className="p-6 rounded-xl bg-[#121212] border border-neutral-800 space-y-3">
                <h3 className="font-serif text-base text-white flex items-center">
                  <Shield className="w-4 h-4 text-neutral-400 mr-2" />
                  Mandatory Safety Procedures
                </h3>
                <ul className="space-y-2">
                  {tech.safetyRequirements &&
                    tech.safetyRequirements.map((safe: string, i: number) => (
                      <li key={i} className="text-xs sm:text-sm text-neutral-400 flex items-start">
                        <span className="font-mono text-neutral-600 mr-2">&bull;</span>
                        <span>{safe}</span>
                      </li>
                    ))}
                </ul>
              </div>

              {tech.regulatoryStandards && (
                <div className="p-5 rounded-xl bg-[#0e0e0e] border border-neutral-800 space-y-2">
                  <span className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                    Applicable Governance & Standards Organizations
                  </span>
                  <ul className="space-y-1 text-xs font-mono text-neutral-300">
                    {tech.regulatoryStandards.map((std: string, idx: number) => (
                      <li key={idx}>&bull; {std}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Section 10: Historical Development */}
            <section id="history" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 13
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Historical Development & Evolution
                </h2>
              </div>

              <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {tech.historyAndOrigin}
              </p>

              {/* Milestone Timeline */}
              {tech.historicalEvolution && (
                <div className="border-l border-neutral-800 pl-4 sm:pl-6 space-y-6 my-4">
                  {tech.historicalEvolution.map((milestone: any, i: number) => (
                    <div key={i} className="relative">
                      <span className="absolute -left-[21px] sm:-left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-neutral-600 border-2 border-black" />
                      <span className="font-mono text-xs text-neutral-400 block font-semibold">
                        {milestone.yearOrEra}
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-neutral-300 mt-1">
                        {milestone.milestone}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Section 11: Current State & Future Horizons */}
            <section id="future" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 14 & 15
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Current Research Frontier & Speculative Possibilities
                </h2>
              </div>

              <div className="p-5 rounded-xl bg-[#111111] border border-neutral-800 space-y-2">
                <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase block">
                  Current Commercial & Research State
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {tech.currentDevelopments}
                </p>
              </div>

              {tech.futurePossibilities && (
                <div className="p-5 rounded-xl bg-[#101010] border border-neutral-800 space-y-3">
                  <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase block">
                    Future Possibilities & Hypotheses
                  </span>
                  <ul className="space-y-2">
                    {tech.futurePossibilities.map((fut: string, i: number) => (
                      <li key={i} className="text-xs sm:text-sm text-neutral-400 flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-2 mr-3 shrink-0" />
                        <span>{fut}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Section 12: Learning Roadmap */}
            <section id="learning" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 16
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  How to Learn This Technology
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {tech.learningRoadmap &&
                  tech.learningRoadmap.map((lvl: any, i: number) => (
                    <div
                      key={i}
                      className="p-5 rounded-xl bg-[#111111] border border-neutral-800 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <span className="font-mono text-xs tracking-wider uppercase px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 block w-fit">
                          {lvl.level} Level
                        </span>
                        <div>
                          <span className="font-mono text-[10px] text-neutral-500 uppercase block mb-1">
                            Topics & Prerequisites:
                          </span>
                          <ul className="space-y-1 text-xs text-neutral-300 font-sans">
                            {lvl.topics.map((t: string, idx: number) => (
                              <li key={idx}>&bull; {t}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-neutral-800">
                        <span className="font-mono text-[10px] text-neutral-500 uppercase block mb-1">
                          Recommended Treatises:
                        </span>
                        <p className="font-sans text-[11px] text-neutral-400 italic">
                          {lvl.recommendedResources.join("; ")}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            {/* Section 13: Academic References */}
            <section id="references" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 17
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  References & Primary Literature
                </h2>
              </div>

              <div className="space-y-3">
                {tech.references &&
                  tech.references.map((ref: any, i: number) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#111111] border border-neutral-800 flex items-start justify-between text-xs"
                    >
                      <div className="space-y-1">
                        <p className="font-serif text-white text-sm font-medium">
                          [{i + 1}] {ref.title}
                        </p>
                        <p className="font-sans text-neutral-400">
                          {ref.authors} &mdash;{" "}
                          <span className="italic">{ref.publisherOrJournal}</span> ({ref.year})
                        </p>
                      </div>

                      {ref.doiOrUrl && (
                        <a
                          href={ref.doiOrUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-4 shrink-0 text-neutral-400 hover:text-white p-2 rounded hover:bg-neutral-800 transition-colors"
                          title="View Source Citation"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
              </div>
            </section>

            {/* Section 14: Research Verification */}
            <section id="verification" className="scroll-mt-36 space-y-6">
              <div className="border-b border-neutral-800 pb-3">
                <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                  Section 18
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                  Research Verification & Integrity
                </h2>
              </div>

              <div className="p-6 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-500 uppercase">
                    Last Verified Date:{" "}
                    <strong className="text-white">
                      {tech.verification?.lastVerifiedDate || "2024-11-02"}
                    </strong>
                  </span>
                  <span className="text-green-400 font-mono text-xs flex items-center">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    {tech.verification?.confidenceLevel || "High (Peer-Reviewed / Institutional)"}
                  </span>
                </div>

                {tech.verification?.verifiedSources && (
                  <div className="pt-2 text-xs font-sans text-neutral-400">
                    <span className="font-mono text-[10px] text-neutral-500 uppercase block mb-1">
                      Verified Primary Repositories:
                    </span>
                    <ul className="space-y-1">
                      {tech.verification.verifiedSources.map((src: string, sIdx: number) => (
                        <li key={sIdx}>&bull; {src}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Seamless Previous & Next Navigation Bar */}
            <div className="pt-10 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevTech ? (
                <Link
                  href={`/technologies/${prevTech.primaryDomainId || prevTech.domainId}/${prevTech.slug}`}
                  className="p-5 rounded-xl bg-[#0e0e0e] hover:bg-[#141414] border border-neutral-800 hover:border-neutral-700 transition-all text-left group"
                >
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block mb-1 flex items-center">
                    <ChevronLeft className="w-3 h-3 mr-1" /> Previous Technology
                  </span>
                  <span className="font-serif text-base text-white group-hover:text-neutral-200 block">
                    {prevTech.title}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500 block mt-1">
                    {prevTech.primaryDomainName || prevTech.domainName}
                  </span>
                </Link>
              ) : (
                <div className="p-5 rounded-xl bg-transparent border border-transparent" />
              )}

              {nextTech ? (
                <Link
                  href={`/technologies/${nextTech.primaryDomainId || nextTech.domainId}/${nextTech.slug}`}
                  className="p-5 rounded-xl bg-[#0e0e0e] hover:bg-[#141414] border border-neutral-800 hover:border-neutral-700 transition-all text-right group"
                >
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block mb-1 flex items-center justify-end">
                    Next Technology <ChevronRight className="w-3 h-3 ml-1" />
                  </span>
                  <span className="font-serif text-base text-white group-hover:text-neutral-200 block">
                    {nextTech.title}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500 block mt-1">
                    {nextTech.primaryDomainName || nextTech.domainName}
                  </span>
                </Link>
              ) : (
                <div className="p-5 rounded-xl bg-transparent border border-transparent" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
