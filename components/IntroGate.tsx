"use client";

import React, { useState, useEffect } from "react";
import { CinematicIntro } from "./CinematicIntro";

export function IntroGate({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    // Check if intro was already shown in this session
    const seen = sessionStorage.getItem("perfexo-intro-seen");
    if (seen) {
      setShowIntro(false);
      setIntroComplete(true);
    }
  }, []);

  const handleIntroComplete = () => {
    setIntroComplete(true);
    sessionStorage.setItem("perfexo-intro-seen", "true");
    // Small delay before hiding to let fade-out complete
    setTimeout(() => setShowIntro(false), 800);
  };

  return (
    <>
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      <div
        style={{
          opacity: introComplete ? 1 : 0,
          transition: "opacity 0.8s ease-in-out",
        }}
      >
        {children}
      </div>
    </>
  );
}

