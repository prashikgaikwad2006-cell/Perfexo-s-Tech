"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Sparkles } from "lucide-react";

interface Challenge {
  slug: string;
  title: string;
  prompt: string;
  category: string;
  options: { id: string; text: string }[];
  xpReward: number;
  coinsReward: number;
  date: string;
}

export default function ChallengePage() {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<{ correct: boolean; xpAwarded: number; alreadyClaimed: boolean } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/challenge/daily", { cache: "no-store" })
      .then(async (response) => await response.json())
      .then((data) => {
        if (!active) return;
        setChallenge(data.challenge as Challenge | null);
        setLoading(false);
      })
      .catch(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/challenge/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: challenge?.slug, answerId: answer }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(
          data.error === "Authentication required."
            ? "Sign in on the Profile page to claim challenge rewards."
            : data.error || "Unable to submit."
        );
        return;
      }
      setResult(data.result);
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">DAILY CHALLENGE</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white mb-5">
          Daily Challenge
        </h1>
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 max-w-2xl mb-10">
          <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 font-light leading-relaxed">
            One knowledge challenge per day. Rewards are calculated on the server and can be claimed once.
          </p>
        </div>

        {loading ? (
          <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase py-12">Loading challenge…</div>
        ) : !challenge ? (
          <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-8 shadow-subtle-card">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
              <Clock className="w-4 h-4" />
              <span>No challenge scheduled today</span>
            </div>
            <p className="font-sans text-sm text-neutral-400 font-light leading-relaxed">
              A new challenge will be published soon. Explore the encyclopedia in the meantime.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
              <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
                <Sparkles className="w-4 h-4" />
                <span>{challenge.category} · +{challenge.xpReward} XP · +{challenge.coinsReward} coins</span>
              </div>
              <h2 className="font-serif text-2xl text-white mb-6">{challenge.prompt}</h2>
              <div className="space-y-2">
                {challenge.options.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-center space-x-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                      answer === option.id
                        ? "bg-neutral-900 border-neutral-500"
                        : "bg-[#121212] border-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    <input
                      type="radio"
                      name="challenge-answer"
                      value={option.id}
                      checked={answer === option.id}
                      onChange={() => setAnswer(option.id)}
                      className="accent-white"
                    />
                    <span className="font-sans text-sm text-neutral-300">{option.text}</span>
                  </label>
                ))}
              </div>
            </div>

            {message && (
              <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3">{message}</p>
            )}

            {result && (
              <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 shadow-subtle-card">
                <div className="flex items-center space-x-2 text-neutral-300 font-mono text-xs uppercase tracking-widest mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{result.alreadyClaimed ? "Already claimed" : result.correct ? "Correct answer" : "Answer recorded"}</span>
                </div>
                <div className="font-serif text-2xl text-white">
                  {result.alreadyClaimed ? "Come back tomorrow" : `+${result.xpAwarded ?? 0} XP`}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !answer || result?.alreadyClaimed}
              className="px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs tracking-[0.18em] uppercase font-semibold hover:bg-neutral-200 transition-colors disabled:opacity-50"
            >
              {busy ? "Checking…" : "Submit challenge"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
