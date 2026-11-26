"use client";

import React, { useState, useEffect, useCallback } from "react";

export function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  // Phase 0: Black screen
  // Phase 1: Particle lines converge
  // Phase 2: "PERFEXO'S TECH" logo reveal with glow
  // Phase 3: Tagline reveal
  // Phase 4: Founded by text
  // Phase 5: Fade out

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1400),
      setTimeout(() => setPhase(3), 2800),
      setTimeout(() => setPhase(4), 4000),
      setTimeout(() => setPhase(5), 5500),
      setTimeout(() => onComplete(), 6500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    setPhase(5);
    setTimeout(onComplete, 400);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#020202] flex flex-col items-center justify-center overflow-hidden cursor-pointer transition-opacity duration-700 ${
        phase >= 5 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      onClick={handleSkip}
    >
      {/* Animated scan lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              left: phase >= 1 ? "0%" : "-100%",
              right: phase >= 1 ? "0%" : "100%",
              transition: `all 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`,
              opacity: phase >= 4 ? 0 : 0.6,
            }}
          />
        ))}
      </div>

      {/* Corner brackets */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left */}
        <div
          className="absolute top-8 left-8 transition-all duration-1000"
          style={{
            opacity: phase >= 1 ? 0.4 : 0,
            transform: phase >= 1 ? "translate(0,0)" : "translate(-20px,-20px)",
          }}
        >
          <div className="w-8 h-[1px] bg-white" />
          <div className="w-[1px] h-8 bg-white" />
        </div>
        {/* Top-right */}
        <div
          className="absolute top-8 right-8 transition-all duration-1000"
          style={{
            opacity: phase >= 1 ? 0.4 : 0,
            transform: phase >= 1 ? "translate(0,0)" : "translate(20px,-20px)",
          }}
        >
          <div className="w-8 h-[1px] bg-white ml-auto" />
          <div className="w-[1px] h-8 bg-white ml-auto" />
        </div>
        {/* Bottom-left */}
        <div
          className="absolute bottom-8 left-8 transition-all duration-1000"
          style={{
            opacity: phase >= 1 ? 0.4 : 0,
            transform: phase >= 1 ? "translate(0,0)" : "translate(-20px,20px)",
          }}
        >
          <div className="w-[1px] h-8 bg-white" />
          <div className="w-8 h-[1px] bg-white" />
        </div>
        {/* Bottom-right */}
        <div
          className="absolute bottom-8 right-8 transition-all duration-1000"
          style={{
            opacity: phase >= 1 ? 0.4 : 0,
            transform: phase >= 1 ? "translate(0,0)" : "translate(20px,20px)",
          }}
        >
          <div className="w-[1px] h-8 bg-white ml-auto" />
          <div className="w-8 h-[1px] bg-white ml-auto" />
        </div>
      </div>

      {/* Center radial glow */}
      <div
        className="absolute inset-0 transition-opacity duration-1000 pointer-events-none"
        style={{
          opacity: phase >= 2 ? 1 : 0,
          background:
            "radial-gradient(ellipse 600px 400px at center, rgba(255,255,255,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Horizontal divider line - top */}
      <div
        className="absolute left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000"
        style={{
          top: "38%",
          width: phase >= 2 ? "60%" : "0%",
          opacity: phase >= 4 ? 0 : 1,
        }}
      />

      {/* Main Logo */}
      <div className="relative z-10 text-center space-y-5">
        {/* Small pre-title */}
        <div
          className="transition-all duration-700"
          style={{
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? "translateY(0)" : "translateY(15px)",
          }}
        >
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.5em] text-neutral-500 uppercase">
            — Presenting —
          </span>
        </div>

        {/* PERFEXO'S TECH - Main title */}
        <div
          className="transition-all duration-1000"
          style={{
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? "translateY(0) scale(1)" : "translateY(30px) scale(0.9)",
            filter: phase >= 2 ? "blur(0px)" : "blur(8px)",
          }}
        >
          <h1
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal text-white tracking-tight"
            style={{
              textShadow:
                phase >= 2
                  ? "0 0 80px rgba(255,255,255,0.15), 0 0 200px rgba(255,255,255,0.05)"
                  : "none",
            }}
          >
            PERFEXO&apos;S
          </h1>
          <h1
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal tracking-tight mt-[-0.1em]"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #888888 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "none",
            }}
          >
            TECH
          </h1>
        </div>

        {/* Divider */}
        <div
          className="flex items-center justify-center space-x-3 transition-all duration-700"
          style={{
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "scaleX(1)" : "scaleX(0)",
          }}
        >
          <div className="w-12 h-[1px] bg-neutral-600" />
          <div className="w-1.5 h-1.5 rotate-45 border border-neutral-500" />
          <div className="w-12 h-[1px] bg-neutral-600" />
        </div>

        {/* Tagline */}
        <div
          className="transition-all duration-700"
          style={{
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? "translateY(0)" : "translateY(15px)",
          }}
        >
          <p className="font-mono text-xs sm:text-sm tracking-[0.3em] text-neutral-300 uppercase">
            The World of Technology, Explained.
          </p>
        </div>

        {/* Founded by */}
        <div
          className="transition-all duration-700 pt-4"
          style={{
            opacity: phase >= 4 ? 1 : 0,
            transform: phase >= 4 ? "translateY(0)" : "translateY(10px)",
          }}
        >
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.4em] text-neutral-500 uppercase">
            Created &amp; Founded by
          </p>
          <p className="font-serif text-lg sm:text-xl text-neutral-300 mt-1 tracking-wide">
            Gaikwad Prashik
          </p>
        </div>
      </div>

      {/* Horizontal divider line - bottom */}
      <div
        className="absolute left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000"
        style={{
          bottom: "38%",
          width: phase >= 2 ? "60%" : "0%",
          opacity: phase >= 4 ? 0 : 1,
        }}
      />

      {/* Skip hint */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-500"
        style={{ opacity: phase >= 2 && phase < 5 ? 0.4 : 0 }}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-neutral-500 uppercase">
          Click anywhere to skip
        </span>
      </div>

      {/* Ambient floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[2px] h-[2px] bg-white/20 rounded-full"
            style={{
              left: `${5 + (i * 37) % 90}%`,
              top: `${10 + (i * 53) % 80}%`,
              opacity: phase >= 1 ? (0.1 + (i % 5) * 0.08) : 0,
              transition: `opacity 2s ease ${i * 0.1}s`,
              animation: phase >= 1 ? `float-particle ${3 + (i % 4)}s ease-in-out infinite ${i * 0.2}s` : "none",
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-8px) translateX(4px); }
          66% { transform: translateY(4px) translateX(-6px); }
        }
      `}</style>
    </div>
  );
}

