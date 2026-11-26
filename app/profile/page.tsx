"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Coins,
  Flame,
  Gift,
  LogIn,
  LogOut,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";

interface SessionUser {
  id: string;
  email: string | null;
  username: string | null;
  avatarUrl: string | null;
  xp: number;
  level: number;
  streakDays: number;
}

interface SessionState {
  configured: boolean;
  authenticated: boolean;
  user: SessionUser | null;
}

interface AchievementView {
  code: string;
  title: string;
  description: string;
  icon: string | null;
  unlocked: boolean;
  progress: { current: number; target: number; percent: number };
}

interface TreasureStatus {
  xp: number;
  coins: number;
  streakDays: number;
  articlesRead: number;
  level: number;
  progress: { earnedInLevel: number; needed: number; percent: number };
  todayClaimed: boolean;
  nextReward: { xp: number; coins: number };
}

const inputClass =
  "w-full bg-[#0d0d0d] border border-[#262626] focus:border-neutral-400 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 font-sans outline-none transition-colors";

export default function ProfilePage() {
  const [session, setSession] = useState<SessionState | null>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [treasure, setTreasure] = useState<TreasureStatus | null>(null);
  const [claimMessage, setClaimMessage] = useState<string | null>(null);
  const [achievements, setAchievements] = useState<AchievementView[]>([]);

  const loadSession = useCallback(async () => {
    try {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      const data: SessionState = await response.json();
      setSession(data);
    } catch {
      setSession({ configured: false, authenticated: false, user: null });
    }
  }, []);

  useEffect(() => {
    void loadSession();
  }, [loadSession]);

  const loadTreasure = useCallback(async () => {
    try {
      const response = await fetch("/api/treasure/status", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      setTreasure(data.status as TreasureStatus);
    } catch {
      // Treasure is optional; the profile still renders.
    }
  }, []);

  const loadAchievements = useCallback(async () => {
    try {
      const response = await fetch("/api/achievements", { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      setAchievements(data.achievements as AchievementView[]);
    } catch {
      // Achievements are optional; the profile still renders.
    }
  }, []);

  useEffect(() => {
    if (session?.authenticated) {
      void loadTreasure();
      void loadAchievements();
    }
  }, [session?.authenticated, loadTreasure, loadAchievements]);

  const handleClaim = async () => {
    setBusy(true);
    setClaimMessage(null);
    try {
      const response = await fetch("/api/treasure/daily-claim", { method: "POST" });
      const data = await response.json();
      if (!response.ok) {
        setClaimMessage(data.error || "Unable to claim today's treasure.");
        return;
      }
      setClaimMessage(
        data.result?.alreadyClaimed
          ? "You already claimed today's treasure."
          : `Claimed +${data.result?.rewardXp ?? 0} XP and ${data.result?.rewardCoins ?? 0} coins.`
      );
      await loadTreasure();
    } catch {
      setClaimMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const payload =
        mode === "login"
          ? { email, password }
          : { email, password, username: username || undefined };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Unable to continue.");
        return;
      }

      if (mode === "signup" && data.requiresConfirmation) {
        setMessage("Check your email to confirm your account, then sign in.");
        setMode("login");
        return;
      }

      setPassword("");
      await loadSession();
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      await loadSession();
    } finally {
      setBusy(false);
    }
  };

  const user = session?.user;

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">PROFILE</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-white mb-5 leading-tight">
          Your PERFEXO Profile
        </h1>
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 max-w-2xl mb-10">
          <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 font-light leading-relaxed">
            Your learning journey across the encyclopedia: progress, streaks and achievements.
            Private account details are never shown publicly.
          </p>
        </div>

        {!session ? (
          <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase py-12">
            Loading account…
          </div>
        ) : !session.configured ? (
          <div className="max-w-2xl rounded-xl bg-[#0e0e0e] border border-neutral-800 p-8 shadow-subtle-card">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>Account services offline</span>
            </div>
            <p className="font-sans text-sm text-neutral-400 font-light leading-relaxed">
              Profiles, XP and achievements require Supabase configuration. The encyclopedia
              remains fully available. See <code className="font-mono text-neutral-300">docs/SUPABASE_SETUP.md</code>.
            </p>
            <Link
              href="/technologies"
              className="mt-6 inline-flex items-center space-x-2 font-mono text-xs tracking-widest uppercase text-white border-b border-white pb-0.5"
            >
              <span>Browse technologies</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : !session.authenticated || !user ? (
          <div className="max-w-xl rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
            <div className="flex items-center space-x-2 mb-6">
              {(["login", "signup"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setMode(value);
                    setMessage(null);
                  }}
                  className={`px-5 py-2 rounded-full font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    mode === value
                      ? "bg-white text-black"
                      : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
                  }`}
                >
                  {value === "login" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="explorer_01"
                    className={inputClass}
                    autoComplete="username"
                  />
                </div>
              )}
              <div>
                <label className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                  autoComplete="email"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block mb-2">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className={inputClass}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
              </div>

              {message && (
                <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs tracking-[0.18em] uppercase font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <LogIn className="w-4 h-4" />
                <span>{busy ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full border border-neutral-700 bg-neutral-900 flex items-center justify-center">
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.avatarUrl} alt="" loading="lazy" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-neutral-400" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="font-serif text-2xl text-white">{user.username || "Explorer"}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500">
                    {user.email || "PERFEXO member"}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={busy}
                className="px-6 py-2.5 rounded-full border border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 font-mono text-[11px] tracking-widest uppercase transition-colors flex items-center space-x-2 disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Level", value: user.level, icon: Sparkles },
                { label: "Total XP", value: user.xp, icon: Trophy },
                { label: "Day streak", value: user.streakDays, icon: Flame },
                { label: "Articles read", value: treasure?.articlesRead ?? 0, icon: BookOpen },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#0e0e0e] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all p-5 shadow-subtle-card"
                >
                  <stat.icon className="w-4 h-4 text-neutral-400 mb-4" />
                  <div className="font-serif text-3xl text-white">{stat.value}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
              <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-6">
                <Coins className="w-4 h-4" />
                <span>Perfexo Treasure / Daily Reward</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <div className="font-serif text-3xl text-white">{treasure?.coins ?? 0}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mt-1">Coins</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-white">{treasure?.streakDays ?? 0}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mt-1">Day streak</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-white">
                    +{treasure?.nextReward.xp ?? 10} XP
                  </div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mt-1">Next reward</div>
                </div>
              </div>

              {treasure && (
                <div className="mb-6">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-2">
                    <span>Level {treasure.level} progress</span>
                    <span>{treasure.progress.needed} XP to next level</span>
                  </div>
                  <div className="h-[2px] w-full bg-neutral-800">
                    <div
                      className="h-full bg-white transition-all"
                      style={{ width: `${treasure.progress.percent}%` }}
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleClaim}
                disabled={busy || treasure?.todayClaimed}
                className="px-8 py-3 rounded-full bg-white text-black font-mono text-xs tracking-[0.18em] uppercase font-semibold hover:bg-neutral-200 transition-colors inline-flex items-center space-x-2 disabled:opacity-50"
              >
                <Gift className="w-4 h-4" />
                <span>
                  {busy
                    ? "Please wait…"
                    : treasure?.todayClaimed
                      ? "Claimed today"
                      : "Claim daily treasure"}
                </span>
              </button>

              {claimMessage && (
                <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3 mt-4">
                  {claimMessage}
                </p>
              )}

              <p className="font-sans text-xs text-neutral-500 font-light leading-relaxed mt-6">
                Rewards are calculated on the server. One claim per day is enforced by the database.
              </p>
            </div>

            <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
              <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-6">
                <Trophy className="w-4 h-4" />
                <span>Achievements</span>
              </div>

              {achievements.length === 0 ? (
                <p className="font-sans text-sm text-neutral-500 font-light">
                  Achievements will appear here once the database is configured.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.code}
                      className={`rounded-lg border p-4 transition-colors ${
                        achievement.unlocked
                          ? "bg-neutral-900 border-neutral-600"
                          : "bg-[#121212] border-neutral-800"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-serif text-lg text-white">{achievement.title}</span>
                        <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-500">
                          {achievement.unlocked ? "Unlocked" : `${achievement.progress.current}/${achievement.progress.target}`}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed mb-3">
                        {achievement.description}
                      </p>
                      <div className="h-[2px] w-full bg-neutral-800">
                        <div
                          className="h-full bg-white transition-all"
                          style={{ width: `${achievement.progress.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
