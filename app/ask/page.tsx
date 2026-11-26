"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Mic, Send, Sparkles, Volume2 } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface Recommendation {
  title: string;
  url: string;
  summary: string;
}

const quickPrompts = [
  "How does an MRI scanner work?",
  "Explain CRISPR gene editing simply",
  "What is a tokamak fusion reactor?",
  "Summarize how EUV lithography works",
];

export default function AskPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [mode, setMode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVoiceSupported(
      Boolean(
        typeof window !== "undefined" &&
          ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
      )
    );
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    const prompt = text.trim();
    if (!prompt || busy) return;

    const conversation = [...messages, { role: "user" as const, content: prompt }];
    setMessages(conversation);
    setInput("");
    setBusy(true);
    setMessage(null);

    try {
      const response = await fetch("/api/ask-perfexo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Unable to reach the assistant.");
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.result.answer }]);
      setRecommendations(data.result.recommendations ?? []);
      setMode(data.result.mode ?? null);
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const startVoiceInput = () => {
    const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Recognition) return;
    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (typeof transcript === "string") setInput(transcript);
    };
    recognition.start();
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden pb-24 selection:bg-white selection:text-black">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">
            EXPLORE
          </Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">ASK PERFEXO</span>
        </div>

        <div className="mb-8">
          <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4" />
            <span>AI ASSISTANT</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
            Ask Perfexo
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light leading-relaxed mt-4 max-w-2xl">
            Ask about any technology, request a simpler explanation, or explore a study path.
            Answers can suggest relevant PERFEXO encyclopedia articles.
          </p>
        </div>

        <div className="rounded-xl bg-[#0e0e0e] border border-neutral-800 shadow-subtle-card overflow-hidden">
          <div className="px-4 sm:px-6 py-2.5 bg-[#090909] border-b border-neutral-800 flex items-center space-x-2 overflow-x-auto">
            <span className="text-[10px] text-neutral-500 uppercase shrink-0 flex items-center font-mono">
              <Sparkles className="w-3 h-3 mr-1" /> Try:
            </span>
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void send(prompt)}
                className="px-2.5 py-1 rounded-full bg-[#141414] hover:bg-[#202020] border border-neutral-800 text-neutral-300 hover:text-white text-[11px] shrink-0 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6 space-y-4 min-h-[280px] max-h-[60vh] overflow-y-auto">
            {messages.length === 0 ? (
              <p className="font-sans text-sm text-neutral-500 font-light">
                Start with a question above, or type below.
              </p>
            ) : (
              messages.map((item, index) => (
                <div
                  key={`${index}-${item.role}`}
                  className={`rounded-lg border px-4 py-3 ${
                    item.role === "user"
                      ? "bg-neutral-900 border-neutral-700 ml-6 sm:ml-16"
                      : "bg-[#121212] border-neutral-800 mr-2 sm:mr-16"
                  }`}
                >
                  <div className="font-mono text-[9px] tracking-widest uppercase text-neutral-500 mb-2">
                    {item.role === "user" ? "You" : "Ask Perfexo"}
                  </div>
                  <p className="font-sans text-sm text-neutral-200 leading-relaxed whitespace-pre-wrap">
                    {item.content}
                  </p>
                  {item.role === "assistant" && (
                    <button
                      type="button"
                      onClick={() => speak(item.content)}
                      className="mt-3 inline-flex items-center space-x-1.5 font-mono text-[10px] tracking-widest uppercase text-neutral-500 hover:text-white transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  )}
                </div>
              ))
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
            className="flex items-center px-4 sm:px-6 py-4 border-t border-neutral-800 bg-[#0a0a0a]"
          >
            {voiceSupported && (
              <button
                type="button"
                onClick={startVoiceInput}
                title="Voice input"
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <Mic className="w-4 h-4" />
              </button>
            )}
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a technology or concept..."
              className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-neutral-500 font-sans outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="p-2 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-50"
              title="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {message && (
          <p className="font-mono text-[11px] text-neutral-300 border-l border-neutral-600 pl-3 mt-4">{message}</p>
        )}

        {mode === "catalog" && messages.length > 0 && (
          <p className="font-mono text-[10px] text-neutral-500 mt-4">
            Offline catalog mode: answers are drawn directly from encyclopedia records. Add AI_API_KEY on the server for generated answers.
          </p>
        )}

        {recommendations.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center space-x-2 text-neutral-400 font-mono text-xs uppercase tracking-widest mb-4">
              <BookOpen className="w-4 h-4" />
              <span>Learn more on PERFEXO Technology</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recommendations.map((article) => (
                <Link
                  key={article.url}
                  href={article.url}
                  className="group rounded-lg bg-[#0e0e0e] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg text-white">{article.title}</span>
                    <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="font-sans text-xs text-neutral-400 mt-2 line-clamp-2">{article.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
