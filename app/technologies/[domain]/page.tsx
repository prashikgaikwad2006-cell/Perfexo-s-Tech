"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Layers, Clock, ShieldAlert, Cpu } from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function DomainDetailPage() {
  const params = useParams();
  const domainId = params.domain as string;
  const { domains, technologies } = useTechContext();

  const domain = domains.find((d) => d.id === domainId);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  const domainTechnologies = technologies.filter(
    (t: any) =>
      t.domainId === domainId ||
      t.primaryDomainId === domainId ||
      t.secondaryDomainIds?.includes(domainId)
  );

  const displayedTechnologies = selectedSubcategory
    ? domainTechnologies.filter((t: any) =>
        t.subcategories?.some((s: string) =>
          s.toLowerCase().includes(selectedSubcategory.toLowerCase())
        ) ||
        t.title.toLowerCase().includes(selectedSubcategory.toLowerCase()) ||
        t.overview.toLowerCase().includes(selectedSubcategory.toLowerCase())
      )
    : domainTechnologies;

  if (!domain) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-serif text-3xl mb-4">Domain Not Found</h1>
        <p className="font-mono text-sm text-neutral-400 mb-8">
          The requested technology domain could not be located in the encyclopedia index.
        </p>
        <Link
          href="/technologies"
          className="px-6 py-2.5 rounded-full border border-neutral-600 hover:border-white font-mono text-xs uppercase"
        >
          Return to Technologies Overview
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-24">
      {/* Hero Banner with Monochrome Photography */}
      <div className="relative w-full h-[320px] sm:h-[400px] overflow-hidden border-b border-neutral-800">
        <div
          className="absolute inset-0 bg-cover bg-center filter grayscale contrast-130 brightness-50"
          style={{ backgroundImage: `url('${domain.imageUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-10">
          <Link
            href="/technologies"
            className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-neutral-400 hover:text-white uppercase mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ALL TECHNOLOGY DOMAINS</span>
          </Link>
          <div className="flex items-center space-x-3 mb-2">
            <span className="font-mono text-xs text-neutral-400 tracking-widest px-2.5 py-0.5 rounded bg-black/60 border border-neutral-700">
              DOMAIN {domain.number}
            </span>
            <span className="font-mono text-xs text-neutral-400">
              {domain.eraCoverage}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            {domain.name}
          </h1>
          <p className="text-sm sm:text-base text-neutral-300 font-sans max-w-3xl mt-3 line-clamp-2 leading-relaxed">
            {domain.longDescription}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Subcategories Filter Pills */}
        <div className="mb-10 pb-6 border-b border-neutral-800">
          <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-3 flex items-center">
            <Layers className="w-3 h-3 mr-1.5" /> Sub-disciplines & Focus Areas
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedSubcategory(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedSubcategory === null
                  ? "bg-white text-black font-medium"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              }`}
            >
              All Topics ({domainTechnologies.length})
            </button>
            {domain.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() =>
                  setSelectedSubcategory(selectedSubcategory === sub ? null : sub)
                }
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                  selectedSubcategory === sub
                    ? "bg-white text-black font-medium"
                    : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Technologies Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-white">
              Documented Technologies in this Domain
            </h2>
            <span className="font-mono text-xs text-neutral-500">
              {domainTechnologies.length} Verified Entries
            </span>
          </div>

          {displayedTechnologies.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-neutral-800 rounded-xl p-8">
              <Cpu className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
              <h3 className="font-serif text-lg text-neutral-300">
                {selectedSubcategory
                  ? `No verified articles yet in "${selectedSubcategory}"`
                  : "Articles in Peer-Review Pipeline"}
              </h3>
              <p className="font-sans text-xs text-neutral-500 max-w-md mx-auto mt-2 leading-relaxed">
                {selectedSubcategory
                  ? "Try selecting another subcategory or reset the filter to view all technologies in this domain."
                  : `Peer-reviewed documentation for ${domain.name} subcategories is currently being formulated in accordance with encyclopedia quality standards.`}
              </p>
              {selectedSubcategory ? (
                <button
                  onClick={() => setSelectedSubcategory(null)}
                  className="mt-4 px-4 py-2 font-mono text-xs text-white bg-neutral-850 hover:bg-neutral-800 rounded-lg border border-neutral-750"
                >
                  View All {domainTechnologies.length} Articles
                </button>
              ) : (
                <Link
                  href="/admin"
                  className="mt-5 inline-block font-mono text-xs text-neutral-400 hover:text-white border border-neutral-800 px-4 py-2 rounded-lg"
                >
                  Draft an entry in Admin Dashboard &rarr;
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayedTechnologies.map((tech) => (
                <Link
                  key={tech.slug}
                  href={`/technologies/${domain.id}/${tech.slug}`}
                  className="group bg-[#111111] hover:bg-[#161616] border border-neutral-800 hover:border-neutral-600 rounded-xl overflow-hidden transition-all duration-300 p-6 flex flex-col justify-between shadow-subtle-card hover:shadow-glow"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                        {tech.era} &bull; {tech.status}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500">
                        Level: {tech.difficulty}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-neutral-100 transition-colors mb-2">
                      {tech.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-3 mb-4">
                      {tech.overview}
                    </p>

                    {/* Quick Specs Pill Grid */}
                    <div className="grid grid-cols-2 gap-2 my-4 pt-3 border-t border-neutral-850">
                      {tech.quickStats.slice(0, 2).map((stat, i) => (
                        <div key={i} className="text-[10px] font-mono">
                          <span className="text-neutral-500 block">{stat.label}</span>
                          <span className="text-neutral-300 font-medium">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-850 flex items-center justify-between text-xs font-mono text-neutral-400 group-hover:text-white">
                    <span>Explore 30-Section Documentation</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Next / Previous Domain Navigation */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex items-center justify-between text-xs font-mono">
          <Link
            href="/technologies"
            className="text-neutral-400 hover:text-white flex items-center space-x-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All 25 Domains</span>
          </Link>
          <Link
            href="/compare"
            className="text-neutral-400 hover:text-white flex items-center space-x-2"
          >
            <span>Compare Technologies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

