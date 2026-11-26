"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Sparkles, Trophy } from "lucide-react";

interface Choice {
  id: string;
  text: string;
}
interface Question {
  id: string;
  position: number;
  prompt: string;
  choices: Choice[];
}
interface Quiz {
  slug: string;
  title: string;
  technologySlug: string | null;
  domainId: string | null;
  difficulty: string;
  xpReward: number;
  questions: Question[];
}

export default function QuizPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; total: number; xpAwarded: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/api/quiz/${slug}`, { cache: "no-store" })
      .then(async (response) => ({ ok: response.ok, data: await response.json() }))
      .then(({ ok, data }) => {
        if (!active) return;
        if (ok) setQuiz(data.quiz as Quiz);
        setLoading(false);
      })
      .catch(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [slug]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch("/api/quiz/attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, answers }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(
          data.error === "Authentication required."
            ? "Sign in on the Profile page to earn XP from quizzes."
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
          <Link href="/technologies" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">QUIZ</span>
        </div>

        {loading ? (
          <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase py-12">Loading quiz…</div>
        ) : !quiz ? (
          <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-8 shadow-subtle-card">
            <h1 className="font-serif text-3xl text-white mb-4">Quiz not available</h1>
            <p className="font-sans text-sm text-neutral-400 font-light leading-relaxed mb-6">
              This quiz has not been published yet. Browse the encyclopedia to find more learning material.
            </p>
            <Link
              href="/technologies"
              className="inline-flex items-center space-x-2 font-mono text-xs tracking-widest uppercase text-white border-b border-white pb-0.5"
            >
              <span>Browse technologies</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4" />
                <span>{quiz.difficulty} · {quiz.xpReward} XP available</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
                {quiz.title}
              </h1>
              {quiz.technologySlug && (
                <Link
                  href={`/technologies/${quiz.domainId || "general"}/${quiz.technologySlug}`}
                  className="mt-4 inline-flex items-center space-x-2 font-mono text-xs tracking-widest uppercase text-neutral-300 hover:text-white border-b border-neutral-600 pb-0.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read the article</span>
                </Link>
              )}
            </div>

            <form onSubmit={submit} className="space-y-4">
              {quiz.questions.map((question, index) => (
                <div
                  key={question.id}
                  className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 shadow-subtle-card"
                >
                  <div className="font-mono text-[10px] tracking-widest uppercase text-neutral-500 mb-3">
                    Question {index + 1} / {quiz.questions.length}
                  </div>
                  <h2 className="font-serif text-xl text-white mb-5">{question.prompt}</h2>
                  <div className="space-y-2">
                    {question.choices.map((choice) => (
                      <label
                        key={choice.id}
                        className={`flex items-center space-x-3 rounded-lg border px-4 py-3 cursor-pointer transition-colors ${
                          answers[question.id] === choice.id
                            ? "bg-neutral-900 border-neutral-500"
                            : "bg-[#121212] border-neutral-800 hover:border-neutral-600"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={choice.id}
                          checked={answers[question.id] === choice.id}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [question.id]: choice.id }))
                          }
                          className="accent-white"
                        />
                        <span className="font-sans text-sm text-neutral-300">{choice.text}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {message && (
                <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3">
                  {message}
                </p>
              )}

              {result && (
                <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 shadow-subtle-card">
                  <div className="flex items-center space-x-2 text-neutral-300 font-mono text-xs uppercase tracking-widest mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Quiz complete</span>
                  </div>
                  <div className="font-serif text-3xl text-white">
                    {result.score} / {result.total} correct
                  </div>
                  <div className="font-mono text-[11px] text-neutral-400 mt-2">
                    {result.xpAwarded > 0 ? `+${result.xpAwarded} XP earned` : "No XP awarded this time"}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={busy || quiz.questions.length === 0}
                className="px-8 py-3.5 rounded-full bg-white text-black font-mono text-xs tracking-[0.18em] uppercase font-semibold hover:bg-neutral-200 transition-colors inline-flex items-center space-x-2 disabled:opacity-50"
              >
                <Trophy className="w-4 h-4" />
                <span>{busy ? "Checking…" : "Submit answers"}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
