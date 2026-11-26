"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Gamepad2, Sparkles, Trophy, Zap } from "lucide-react";
import { GAMES } from "@/lib/modules/arcade/games";

type Phase = "idle" | "waiting" | "ready" | "done";

export default function ArcadePage() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const startedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = () => {
    if (timer.current) clearTimeout(timer.current);
    setElapsed(null);
    setMessage(null);
    setPhase("waiting");
    timer.current = setTimeout(() => {
      startedAt.current = performance.now();
      setPhase("ready");
    }, 1500 + Math.random() * 2500);
  };

  const react = async () => {
    if (phase !== "ready") {
      if (phase === "waiting") {
        if (timer.current) clearTimeout(timer.current);
        setPhase("idle");
        setMessage("Too early. Try again.");
      }
      return;
    }

    const ms = Math.round(performance.now() - startedAt.current);
    setElapsed(ms);
    setPhase("done");

    const score = Math.max(0, 300 - ms);
    const xp = Math.min(20, Math.round(score / 15));

    try {
      const response = await fetch("/api/arcade/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: "reaction", score, xp }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(
          data.error === "Authentication required."
            ? "Sign in on the Profile page to earn XP from games."
            : data.error || "Unable to save the session."
        );
        return;
      }
      setMessage(
        data.result.xpAwarded > 0
          ? `+${data.result.xpAwarded} XP earned (daily cap ${data.result.dailyCap}).`
          : "Daily XP cap reached. Play again tomorrow."
      );
    } catch {
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">ARCADE</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-white mb-5">
          PERFEXO Arcade
        </h1>
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 max-w-2xl mb-10">
          <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 font-light leading-relaxed">
            Short games that reward focus and quick thinking. XP is capped per game per day and
            awarded only by the server.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
              <Zap className="w-4 h-4" />
              <span>Play now / Reaction Test</span>
            </div>

            <button
              type="button"
              onClick={phase === "idle" || phase === "done" ? start : react}
              className={`w-full rounded-xl border h-56 sm:h-72 flex flex-col items-center justify-center space-y-3 transition-colors ${
                phase === "ready"
                  ? "bg-white text-black border-white"
                  : phase === "waiting"
                    ? "bg-neutral-900 border-neutral-700 text-neutral-300"
                    : "bg-[#121212] border-neutral-800 text-neutral-200 hover:border-neutral-600"
              }`}
            >
              {phase === "idle" && <><Zap className="w-8 h-8" /><span className="font-mono text-xs tracking-widest uppercase">Start reaction test</span></>}
              {phase === "waiting" && <><Sparkles className="w-8 h-8" /><span className="font-mono text-xs tracking-widest uppercase">Wait for the signal…</span></>}
              {phase === "ready" && <><Zap className="w-8 h-8" /><span className="font-mono text-xs tracking-widest uppercase">Click now!</span></>}
              {phase === "done" && <><Trophy className="w-8 h-8" /><span className="font-serif text-3xl">{elapsed} ms</span><span className="font-mono text-xs tracking-widest uppercase">Play again</span></>}
            </button>

            {message && (
              <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3 mt-4">{message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {GAMES.map((game) => (
              <div
                key={game.slug}
                className="rounded-xl bg-[#0e0e0e] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all p-5 shadow-subtle-card flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Gamepad2 className="w-4 h-4 text-neutral-400" />
                    <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-500">
                      {game.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-white">{game.title}</h3>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed line-clamp-2">
                    {game.description}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-neutral-850 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                  <span>{game.available ? "AVAILABLE" : "COMING SOON"}</span>
                  <span>CAP {game.dailyXpCap} XP/DAY</span>
                </div>
              </div>
            ))}
            <Link
              href="/quiz/magnetic-resonance-imaging"
              className="rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 transition-all p-5 flex items-center justify-between group sm:col-span-2"
            >
              <span className="font-mono text-xs tracking-widest uppercase text-white">
                Prefer knowledge games? Try a quiz
              </span>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
