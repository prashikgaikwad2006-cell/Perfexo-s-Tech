"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, BookOpen, Layers, Clock, Sparkles } from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export function SearchModal() {
  const { isSearchOpen, closeSearch, technologies, domains } = useTechContext();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const quickPills = [
    "ASML EUV Lithography",
    "CRISPR Gene Editing",
    "Haber-Bosch Ammonia",
    "High-Speed Maglev",
    "Industrial Robotic Arm",
    "Direct Air Capture",
    "Subsea Fiber Cable",
    "5-Axis CNC",
    "HVDC Power Grid",
    "Cricket DRS & Hawk-Eye",
    "Semi-Automated Offside",
    "Formula 1 Hybrid ERS",
    "MRI Scanner",
    "Nuclear Fusion Tokamak",
  ];

  useEffect(() => {
    if (isSearchOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          closeSearch();
          return;
        }
        if (event.key === "Tab" && dialogRef.current) {
          const focusable = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          ).filter((element) => !element.hasAttribute("hidden"));

          if (focusable.length === 0) {
            event.preventDefault();
            return;
          }

          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        previousFocusRef.current?.focus();
      };
    } else {
      setQuery("");
    }
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredTechnologies = query.trim()
    ? technologies.filter((tech: any) => {
        return (
          tech.title.toLowerCase().includes(normalizedQuery) ||
          (tech.tagline && tech.tagline.toLowerCase().includes(normalizedQuery)) ||
          (tech.overview && tech.overview.toLowerCase().includes(normalizedQuery)) ||
          (tech.simpleExplanation && tech.simpleExplanation.toLowerCase().includes(normalizedQuery)) ||
          (tech.domainName && tech.domainName.toLowerCase().includes(normalizedQuery)) ||
          (tech.era && tech.era.toLowerCase().includes(normalizedQuery)) ||
          (tech.subcategory && tech.subcategory.toLowerCase().includes(normalizedQuery)) ||
          (tech.mainComponents && tech.mainComponents.some((c: any) => c.name.toLowerCase().includes(normalizedQuery)))
        );
      })
    : technologies.slice(0, 5);

  const filteredDomains = query.trim()
    ? domains.filter(
        (d) =>
          d.name.toLowerCase().includes(normalizedQuery) ||
          d.shortName.toLowerCase().includes(normalizedQuery) ||
          d.description.toLowerCase().includes(normalizedQuery) ||
          d.subcategories.some((s) => s.toLowerCase().includes(normalizedQuery))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-black/85 backdrop-blur-md transition-all animate-fadeIn">
      {/* Background click to dismiss */}
      <div className="fixed inset-0 -z-10" onClick={closeSearch} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search PERFEXO's technology encyclopedia"
        className="w-full max-w-3xl bg-[#0d0d0d] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-neutral-800 bg-[#121212]">
          <Search className="w-5 h-5 text-neutral-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technology, sport, component, era, or scientific principle..."
            className="w-full bg-transparent text-white placeholder-neutral-500 font-sans text-sm sm:text-base outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-neutral-500 hover:text-white mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-neutral-400 bg-neutral-800/80 rounded border border-neutral-700">
            ESC
          </kbd>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-5 py-2.5 bg-[#090909] border-b border-neutral-850 flex items-center space-x-2 overflow-x-auto text-xs font-mono scrollbar-none">
          <span className="text-[10px] text-neutral-500 uppercase shrink-0 flex items-center">
            <Sparkles className="w-3 h-3 mr-1" /> Quick:
          </span>
          {quickPills.map((pill) => (
            <button
              key={pill}
              onClick={() => setQuery(pill)}
              className="px-2.5 py-1 rounded-full bg-[#141414] hover:bg-[#202020] border border-neutral-800 text-neutral-300 hover:text-white text-[11px] shrink-0 transition-colors"
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Quick Domain Matches */}
          {filteredDomains.length > 0 && (
            <div>
              <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-3 flex items-center">
                <Layers className="w-3.5 h-3.5 mr-1.5" /> Matching Disciplines ({filteredDomains.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredDomains.map((dom) => (
                  <Link
                    key={dom.id}
                    href={`/technologies#${dom.id}`}
                    onClick={closeSearch}
                    className="p-3 rounded-lg bg-[#151515] hover:bg-[#1f1f1f] border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <span className="text-neutral-500 font-mono text-xs mr-2">
                        {dom.number} /
                      </span>
                      <span className="text-white text-xs font-serif font-medium group-hover:text-neutral-200">
                        {dom.shortName}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Technology Articles Matches */}
          <div>
            <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-3 flex items-center justify-between">
              <span className="flex items-center">
                <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                {query.trim()
                  ? `Matching Technologies (${filteredTechnologies.length})`
                  : "Recommended Encyclopedia Articles"}
              </span>
              <span className="text-[10px] text-neutral-600">
                {technologies.length} Total Registered
              </span>
            </div>

            {filteredTechnologies.length === 0 ? (
              <div className="py-12 text-center text-neutral-500 font-mono text-xs">
                No matching technology records found for &ldquo;{query}&rdquo;.
                <br />
                <span className="text-neutral-600">
                  Try searching by sport name (e.g. &ldquo;Cricket&rdquo;), scientific law, or domain.
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTechnologies.map((tech: any) => (
                  <Link
                    key={tech.slug}
                    href={`/technologies/${tech.primaryDomainId || tech.domainId}/${tech.slug}`}
                    onClick={closeSearch}
                    className="p-3.5 rounded-xl bg-[#141414] hover:bg-[#1a1a1a] border border-neutral-800/80 hover:border-neutral-600 transition-all block group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                          {tech.era}
                        </span>
                        <h4 className="font-serif text-sm sm:text-base text-white group-hover:text-neutral-100 transition-colors">
                          {tech.title}
                        </h4>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-xs text-neutral-400 mt-1 line-clamp-1 font-sans">
                      {tech.simpleExplanation || tech.tagline || tech.overview}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-[10px] font-mono text-neutral-500">
                      <span>Domain: {tech.primaryDomainName || tech.domainName}</span>
                      <span>•</span>
                      <span>Status: {tech.status}</span>
                      {tech.trlLevel && (
                        <>
                          <span>•</span>
                          <span>TRL: {tech.trlLevel}/9</span>
                        </>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer shortcuts */}
        <div className="px-5 py-3 border-t border-neutral-800 bg-[#0a0a0a] flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <div className="flex items-center space-x-4">
            <span>Press <kbd className="text-neutral-300">ESC</kbd> to exit</span>
            <span>•</span>
            <Link
              href="/technologies"
              onClick={closeSearch}
              className="hover:text-white underline underline-offset-2"
            >
              Browse All Domains
            </Link>
          </div>
          <span className="text-neutral-600">PERFEXO&apos;S TECH ENCYCLOPEDIA</span>
        </div>
      </div>
    </div>
  );
}
