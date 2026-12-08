"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Sparkles,
  Trophy,
  Layers,
  Compass,
  Volume2,
  VolumeX,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  const handleEnter = useCallback((href: string) => {
    setIsEntering(true);
    setTimeout(() => {
      router.push(href);
    }, 400);
  }, [router]);

  useEffect(() => {
    setMounted(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter("/");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleEnter]);

  return (
    <div
      className={`relative min-h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-[#030303] text-white selection:bg-white selection:text-black transition-opacity duration-500 ${
        isEntering ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      {/* Cinematic Dark Natural Mountain Sunset Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat filter grayscale contrast-135 brightness-[0.38] scale-105 transition-transform duration-1000 ease-out"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2600&q=90')",
        }}
      />

      {/* Atmospheric Radial & Vignette Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/75 to-[#030303]/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,_rgba(255,255,255,0.08)_0%,_transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#030303_85%)]" />

      {/* Subtle Star / Particle Grid Effect */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Bar: Minimal Typographic Header */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 sm:py-8 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-3 text-neutral-400">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="tracking-[0.25em] text-[10px] sm:text-xs uppercase">
            PERFEXO&apos;S TECH
          </span>
        </div>

        <div className="flex items-center space-x-4 text-neutral-500 text-[10px] sm:text-xs tracking-widest uppercase">
          <span className="hidden sm:inline-block">FOUNDED BY PRASHIK GAIKWAD</span>
          <span className="hidden sm:inline-block">•</span>
          <span className="text-neutral-400">EST. 2024</span>
        </div>
      </header>

      {/* Central Content: The Kadak Intro Masterpiece */}
      <main className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center my-auto py-10 space-y-8 sm:space-y-10">
        {/* Subtle Ornamental Prefix */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] sm:text-xs font-mono tracking-[0.35em] text-neutral-300 uppercase shadow-glow">
            <span>✦</span>
            <span>WELCOME TO</span>
            <span>✦</span>
          </div>

          {/* Monumental Serif Title */}
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-[0.14em] text-white uppercase leading-[1.05] drop-shadow-2xl">
            PERFEXO&apos;S TECH
          </h1>

          {/* Tagline & Subtitle */}
          <div className="space-y-1 pt-1">
            <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-neutral-200 font-light tracking-wide">
              &ldquo;The World of Technology, Explained.&rdquo;
            </p>
            <p className="font-mono text-xs sm:text-sm tracking-[0.28em] text-neutral-400 uppercase pt-1">
              A Global Technology Encyclopedia
            </p>
          </div>
        </div>

        {/* Thin Luxury Separator with Center Jewel */}
        <div className="relative w-48 sm:w-64 h-[1px] bg-gradient-to-r from-transparent via-neutral-400 to-transparent mx-auto my-6">
          <span className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rotate-45 border border-neutral-400 bg-[#050505]" />
        </div>

        {/* Founding Credit Pill — Prashik Gaikwad */}
        <div className="space-y-2 max-w-md mx-auto">
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.35em] text-neutral-400 uppercase">
            CREATED & FOUNDED BY
          </p>
          <div className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-neutral-900 via-neutral-850 to-neutral-900 border border-neutral-700 shadow-xl">
            <ShieldCheck className="w-4 h-4 text-white shrink-0" />
            <h2 className="font-mono text-sm sm:text-base md:text-lg font-semibold tracking-[0.22em] text-white uppercase">
              PRASHIK GAIKWAD
            </h2>
          </div>
          <p className="font-sans text-xs text-neutral-400 font-light pt-1">
            Documenting, classifying, and explaining human engineering across every era of civilization.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="pt-2">
          <p className="font-mono text-xs sm:text-sm tracking-[0.32em] text-neutral-300 uppercase">
            EXPLORE &bull; LEARN &bull; UNDERSTAND &bull; INNOVATE
          </p>
        </div>

        {/* Kadak Primary Call to Action Button */}
        <div className="pt-4 flex flex-col items-center space-y-4">
          <button
            onClick={() => handleEnter("/")}
            className="group relative inline-flex items-center space-x-4 px-10 py-4 rounded-full bg-white text-black hover:bg-neutral-200 transition-all duration-300 font-mono text-xs sm:text-sm tracking-[0.22em] uppercase font-bold shadow-2xl hover:scale-105 active:scale-95"
          >
            <span>ENTER THE WORLD OF TECHNOLOGY</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            <span className="absolute -inset-1 rounded-full bg-white/20 blur-md -z-10 group-hover:opacity-100 transition-opacity" />
          </button>

          <p className="font-mono text-[10px] text-neutral-500 tracking-wider">
            Press <kbd className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-neutral-300">ENTER</kbd> or click to begin
          </p>
        </div>

        {/* Quick Portal Launchpad (3 Pillars) */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left">
          <button
            onClick={() => handleEnter("/technologies")}
            className="p-3.5 rounded-xl bg-[#0a0a0a]/80 hover:bg-[#141414] border border-neutral-800 hover:border-neutral-600 transition-all flex items-center justify-between group"
          >
            <div>
              <span className="font-mono text-[9px] text-neutral-500 uppercase block tracking-wider">
                Browse
              </span>
              <span className="font-serif text-xs sm:text-sm text-white group-hover:text-neutral-200">
                All 26 Domains
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => handleEnter("/sports")}
            className="p-3.5 rounded-xl bg-[#0a0a0a]/80 hover:bg-[#141414] border border-neutral-800 hover:border-neutral-600 transition-all flex items-center justify-between group"
          >
            <div>
              <span className="font-mono text-[9px] text-neutral-500 uppercase block tracking-wider">
                Specialized Hub
              </span>
              <span className="font-serif text-xs sm:text-sm text-white group-hover:text-neutral-200">
                Sports Technologies
              </span>
            </div>
            <Trophy className="w-4 h-4 text-neutral-500 group-hover:text-white" />
          </button>

          <button
            onClick={() => handleEnter("/taxonomy")}
            className="p-3.5 rounded-xl bg-[#0a0a0a]/80 hover:bg-[#141414] border border-neutral-800 hover:border-neutral-600 transition-all flex items-center justify-between group"
          >
            <div>
              <span className="font-mono text-[9px] text-neutral-500 uppercase block tracking-wider">
                Master Index
              </span>
              <span className="font-serif text-xs sm:text-sm text-white group-hover:text-neutral-200">
                A–Z Taxonomy
              </span>
            </div>
            <Layers className="w-4 h-4 text-neutral-500 group-hover:text-white" />
          </button>
        </div>
      </main>

      {/* Bottom Live Metrics Ticker */}
      <footer className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left font-mono text-[10px] sm:text-xs text-neutral-500">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
          <span className="text-neutral-300">26 Master Domains (A–Z)</span>
          <span>&bull;</span>
          <span className="text-neutral-300">260+ Cataloged Technologies</span>
          <span>&bull;</span>
          <span className="text-neutral-300">Ancient to Future Civilizations</span>
        </div>

        <div className="text-neutral-400">
          Knowledge Without Boundaries &bull; Founded by Prashik Gaikwad
        </div>
      </footer>
    </div>
  );
}
