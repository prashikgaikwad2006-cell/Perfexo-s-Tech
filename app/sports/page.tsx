"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Trophy,
  ArrowRight,
  Eye,
  Radio,
  Activity,
  Layers,
  Shield,
  Zap,
  Target,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function SportsTechHubPage() {
  const { technologies } = useTechContext();
  const [selectedSport, setSelectedSport] = useState<string>("all");

  const sportsTechList = technologies.filter(
    (t: any) =>
      t.domainId === "sports-technologies" ||
      t.primaryDomainId === "sports-technologies" ||
      t.secondaryDomainIds?.includes("sports-technologies")
  );

  const visibleSportsTech =
    selectedSport === "all"
      ? sportsTechList
      : sportsTechList.filter((tech: any) => {
          const searchable = [
            tech.title,
            tech.tagline,
            tech.overview,
            tech.simpleExplanation,
            tech.subcategory,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          const categoryTerms: Record<string, string[]> = {
            cricket: ["cricket", "bat", "drs", "hawkeye", "hawk-eye", "snick", "stump"],
            football: ["football", "soccer", "offside", "match ball", "goal-line"],
            motorsport: ["formula 1", "formula-1", "motorsport", "mgu", "hybrid"],
            tennis: ["tennis", "racket", "racquet", "hawk-eye"],
            athletics: ["athletics", "running", "runner", "track", "wearable", "biometric"],
          };

          return (categoryTerms[selectedSport] ?? []).some((term) =>
            searchable.includes(term)
          );
        });

  const sportCategories = [
    { id: "all", name: "All Sports Technologies" },
    { id: "cricket", name: "Cricket" },
    { id: "football", name: "Football / Soccer" },
    { id: "motorsport", name: "Formula 1 & Motorsport" },
    { id: "tennis", name: "Tennis & Racket Sports" },
    { id: "athletics", name: "Athletics & Running" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <Trophy className="w-4 h-4" />
            <span>SPECIALIZED RESEARCH DOMAIN E</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            Sports Technologies Encyclopedia
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-3xl leading-relaxed">
            The comprehensive scientific documentation of technologies transforming elite athletic competition:
            ball-tracking photogrammetry, connected sensor bladders, high-modulus carbon composites,
            hybrid kinetic energy harvesting, and micro-electromechanical telemetry.
          </p>

          {/* Sport Filter Tabs */}
          <div className="pt-6 flex flex-wrap gap-2">
            {sportCategories.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSport(s.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                  selectedSport === s.id
                    ? "bg-white text-black font-medium"
                    : "bg-[#111111] text-neutral-400 hover:text-white border border-neutral-800"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* The 14 Dimensions of Sports Technology */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
              SYSTEMATIC ANALYSIS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              The 14 Scientific Dimensions of Sports Engineering
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs font-mono">
            {[
              { num: "01", name: "Equipment & Ball Aerodynamics", icon: Target },
              { num: "02", name: "Materials & Bio-Metallurgy", icon: Layers },
              { num: "03", name: "Athlete Wearable Telemetry", icon: Activity },
              { num: "04", name: "Simulation & VR Training", icon: Eye },
              { num: "05", name: "Performance Measurement", icon: BarChart3 },
              { num: "06", name: "Officiating & Review (DRS/VAR)", icon: Shield },
              { num: "07", name: "Injury Prevention & Damping", icon: CheckCircle2 },
              { num: "08", name: "Sports Medicine & Recovery", icon: Activity },
              { num: "09", name: "Stadium Sub-Surface Infrastructure", icon: Zap },
              { num: "10", name: "Broadcasting Optical Tracking", icon: Radio },
              { num: "11", name: "AI Strategy & Analytics", icon: BarChart3 },
              { num: "12", name: "Safety & Concussion Sensors", icon: Shield },
              { num: "13", name: "Historical Equipment Evolution", icon: Trophy },
              { num: "14", name: "Emerging & Future Frontiers", icon: Zap },
            ].map((dim, idx) => {
              const Icon = dim.icon;
              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#0e0e0e] border border-neutral-850 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-neutral-500 text-[10px]">
                    <span>DIMENSION {dim.num}</span>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-sans text-xs text-neutral-200 block font-medium">
                    {dim.name}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Deep-Dive Researched Sports Articles */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                VERIFIED RESEARCH ENTRIES
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white">
                Fully Researched 18-Section Sports Articles
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              {visibleSportsTech.length} Technical Entries Documented
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSportsTech.map((tech: any) => (
              <Link
                key={tech.slug}
                href={`/technologies/${tech.primaryDomainId || tech.domainId}/${tech.slug}`}
                className="group p-7 rounded-2xl bg-[#0f0f0f] hover:bg-[#151515] border border-neutral-800 hover:border-neutral-600 transition-all flex flex-col justify-between shadow-subtle-card hover:shadow-glow"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                      {tech.subcategory || "Sports Engineering"}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">
                      TRL {tech.trlLevel || 9} &bull; {tech.status}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-white group-hover:text-neutral-100 transition-colors">
                    {tech.title}
                  </h3>

                  <p className="font-serif italic text-xs sm:text-sm text-neutral-300">
                    &ldquo;{tech.tagline}&rdquo;
                  </p>

                  <p className="font-sans text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {tech.simpleExplanation || tech.overview}
                  </p>

                  {/* Key Metrics Ribbon */}
                  {tech.quickStats && (
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-neutral-850 text-[10px] font-mono">
                      {tech.quickStats.slice(0, 2).map((s: any, i: number) => (
                        <div key={i}>
                          <span className="text-neutral-500 block uppercase">{s.label}</span>
                          <span className="text-neutral-300 font-medium">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-neutral-850 flex items-center justify-between text-xs font-mono text-neutral-400 group-hover:text-white">
                  <span>Explore Complete 18-Section Research</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Cricket Technology Deep Taxonomy Showcase */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
              SPORT PROFILE 01 &bull; CRICKET
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              The Comprehensive Technology Architecture of Cricket
            </h2>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
              Cricket possesses one of the most technologically advanced officiating and equipment
              ecosystems in global sports. From millimeter-accurate optical camera arrays to acoustic
              microphone frequency filtering, discover how technology governs the modern game.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-sans">
            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">Hawk-Eye Ball Tracking</h4>
              <p className="text-neutral-400 leading-relaxed">
                6–10 synchronized 500 FPS cameras solving epipolar triangulation and aerodynamic
                Magnus drag equations to project whether a delivery hits the stumps.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">UltraEdge & Snickometer</h4>
              <p className="text-neutral-400 leading-relaxed">
                Stump-embedded acoustic directional microphones filtering crowd noise to identify
                the distinct high-frequency audio spike of willow-leather contact.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">HotSpot Thermal Infrared</h4>
              <p className="text-neutral-400 leading-relaxed">
                Military-grade infrared heat sensors detecting the microscopic friction temperature rise
                produced when a 150 km/h ball grazes the edge of a bat.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">Smart Bat Inertial Sensors</h4>
              <p className="text-neutral-400 leading-relaxed">
                5-gram MEMS accelerometers sampling at 1,000 Hz to capture real-time bat speed,
                back-lift angles, and impact sweet-spot twist dynamics.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">LED Zing Stumps & Bails</h4>
              <p className="text-neutral-400 leading-relaxed">
                Microprocessor-controlled radiofrequency contacts that illuminate bright red LEDs
                within 1/1,000th of a second when both bail spigots dislodge.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">SubAir Vacuum Drainage</h4>
              <p className="text-neutral-400 leading-relaxed">
                Sub-surface aeration and vacuum suction pumping 140,000 liters of water per minute,
                drying rain-soaked cricket outfields in under 15 minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Football Technology Showcase */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
              SPORT PROFILE 02 &bull; FOOTBALL / SOCCER
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              The High-Speed Telemetry of Modern Football
            </h2>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
              From the 500 Hz inertial suspension sensor inside the match ball to 12 roof-mounted
              limb-tracking cameras and wearable GPS biometric vests, football has entered the era
              of millisecond precision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">Semi-Automated Offside (SAOT)</h4>
              <p className="text-neutral-400 leading-relaxed">
                500 Hz connected match ball sensor cross-referenced with 29-point player skeletal tracking
                to generate 3D offside avatars in under 25 seconds.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">Goal-Line Technology</h4>
              <p className="text-neutral-400 leading-relaxed">
                7 high-speed cameras per goal post detecting ball boundary crossing within 1 millimeter
                and transmitting encrypted alerts to the referee&apos;s watch in under 1 second.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 space-y-2">
              <h4 className="font-serif text-base text-white">GPS Performance Vests</h4>
              <p className="text-neutral-400 leading-relaxed">
                10 Hz GNSS and 100 Hz tri-axial accelerometers tracking player metabolic power,
                sprint distance, mechanical strain, and cardiac fatigue.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

