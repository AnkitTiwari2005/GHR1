"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe, MapPin } from "lucide-react";
import { METHODOLOGY_STEPS, OFFICE_REGIONS, SITE_CONFIG } from "@/data/site";
import {
  EXECUTIVE_EASE,
  SectionHeader,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const HUB_COORDS: Record<string, { x: number; y: number }[]> = {
  "india-presence": [
    { x: 165, y: 78 },  // Delhi
    { x: 195, y: 84 },  // Noida
    { x: 150, y: 92 },  // Gurgaon
    { x: 120, y: 52 },  // Punjab
    { x: 145, y: 180 }, // Bengaluru
    { x: 175, y: 152 }, // Hyderabad
  ],
  "global-presence": [
    { x: 215, y: 125 }, // India
    { x: 185, y: 112 }, // Dubai
    { x: 68, y: 90 },   // USA
    { x: 148, y: 66 },  // UK
    { x: 60, y: 60 },   // Canada
    { x: 265, y: 188 }, // Australia
  ],
};

export function PresenceAndMethodology() {
  const [activeStep, setActiveStep] = useState(0);
  const [pausedSteps, setPausedSteps] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState(OFFICE_REGIONS[0].id);

  const currentRegion =
    OFFICE_REGIONS.find((r) => r.id === selectedRegion) ?? OFFICE_REGIONS[0];
  const coords = HUB_COORDS[currentRegion.id] ?? HUB_COORDS["india-presence"];

  useEffect(() => {
    if (pausedSteps) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % METHODOLOGY_STEPS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [pausedSteps]);

  return (
    <section className="relative overflow-hidden bg-[#050C1A] py-16 text-white sm:py-22">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* 4-Step Animated Methodology */}
        <SectionHeader
          index="04"
          eyebrow="How We Work"
          title="End-to-End Statutory, Licensing & Payroll Execution"
          description="At Global HR Solution, compliance is a catalyst for success — combining regulatory expertise, automated digitization, and on-ground authority coordination."
          dark
          className="max-w-2xl"
        />

        {/* Animated Progress Connector (Desktop) */}
        <div className="relative mt-10 hidden h-2 items-center px-8 lg:flex">
          <div className="h-[2px] w-full rounded-full bg-white/10" />
          <motion.div
            className="absolute left-8 h-[2px] rounded-full bg-gradient-to-r from-[#E11D2E] via-sky-400 to-cyan-300"
            animate={{
              width: `${((activeStep + 1) / METHODOLOGY_STEPS.length) * 90}%`,
            }}
            transition={{ duration: 0.45, ease: EXECUTIVE_EASE }}
          />
        </div>

        <div
          className="mt-6 grid gap-5 md:grid-cols-2 lg:mt-4 lg:grid-cols-4"
          onMouseEnter={() => setPausedSteps(true)}
          onMouseLeave={() => setPausedSteps(false)}
        >
          {METHODOLOGY_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <div
                key={item.step}
                onMouseEnter={() => {
                  setActiveStep(idx);
                  setPausedSteps(true);
                }}
                onClick={() => {
                  setActiveStep(idx);
                  setPausedSteps(true);
                }}
                className="cursor-pointer"
              >
                <SpotlightCard
                  spotlightColor="rgba(56, 189, 248, 0.1)"
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition duration-300 ${
                    isActive
                      ? "border-sky-400/50 bg-white/[0.06] shadow-lg shadow-sky-950/20"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-code text-2xl font-bold transition-colors ${
                          isActive ? "text-sky-300" : "text-[#E11D2E]"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-sky-400" : "bg-white/15"
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/10 pt-3.5">
                    <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                      {item.deliverable}
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Presence Across India & The World with Animated Node Map */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/15 bg-[#0A162B] shadow-2xl">
          <div className="grid lg:grid-cols-12">
            <div className="border-b border-white/10 p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <span className="font-mono-code inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <Globe className="h-3.5 w-3.5" />
                Our Presence Across The World
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                PAN-Indian Presence &amp; Global Reach
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Headquartered at Express Trade Tower 2 in Noida, serving clients
                across Indian business hubs and international regions.
              </p>

              <div className="mt-6 space-y-2.5">
                {OFFICE_REGIONS.map((region) => {
                  const active = region.id === currentRegion.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setSelectedRegion(region.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold transition ${
                        active
                          ? "border-sky-400/60 bg-sky-500/15 text-white shadow-sm"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"
                      }`}
                    >
                      <span>{region.regionLabel}</span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          active
                            ? "translate-x-0.5 text-sky-300"
                            : "text-slate-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Animated SVG Topology Map */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#050C1A] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                    Active Hub Network
                  </span>
                  <span className="font-mono-code text-[10px] text-sky-300">
                    {currentRegion.cities.length} Locations
                  </span>
                </div>
                <svg
                  viewBox="0 0 320 220"
                  className="h-44 w-full"
                  aria-hidden="true"
                >
                  {/* Coordinate grid rings */}
                  <circle
                    cx="175"
                    cy="115"
                    r="90"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 5"
                    fill="none"
                  />
                  <circle
                    cx="175"
                    cy="115"
                    r="50"
                    stroke="rgba(56,189,248,0.14)"
                    fill="none"
                  />

                  {/* Connecting arcs from Noida/India HQ */}
                  <AnimatePresence mode="wait">
                    <motion.g
                      key={currentRegion.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {coords.map((pt, idx) => {
                        const origin =
                          currentRegion.id === "india-presence"
                            ? coords[1]
                            : coords[0];
                        const midX = (origin.x + pt.x) / 2;
                        const midY = Math.min(origin.y, pt.y) - 18;
                        return (
                          <g key={`${currentRegion.id}-${idx}`}>
                            {pt !== origin && (
                              <motion.path
                                d={`M ${origin.x} ${origin.y} Q ${midX} ${midY} ${pt.x} ${pt.y}`}
                                stroke="rgba(56, 189, 248, 0.45)"
                                strokeWidth="1.5"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{
                                  duration: 0.7,
                                  delay: idx * 0.08,
                                  ease: EXECUTIVE_EASE,
                                }}
                              />
                            )}
                            <motion.circle
                              cx={pt.x}
                              cy={pt.y}
                              r={pt === origin ? 5.5 : 3.8}
                              fill={pt === origin ? "#E11D2E" : "#38BDF8"}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{
                                duration: 0.3,
                                delay: idx * 0.08,
                              }}
                            />
                            <motion.circle
                              cx={pt.x}
                              cy={pt.y}
                              r={pt === origin ? 11 : 8}
                              stroke={
                                pt === origin
                                  ? "rgba(225,29,46,0.5)"
                                  : "rgba(56,189,248,0.35)"
                              }
                              strokeWidth="1"
                              fill="none"
                              animate={{ scale: [0.85, 1.35, 0.85], opacity: [0.8, 0.15, 0.8] }}
                              transition={{
                                duration: 2.6,
                                delay: idx * 0.3,
                                repeat: Infinity,
                              }}
                            />
                          </g>
                        );
                      })}
                    </motion.g>
                  </AnimatePresence>
                </svg>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRegion.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EXECUTIVE_EASE }}
                >
                  <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
                    {currentRegion.coverageNote}
                  </p>
                  <h4 className="mt-3 text-2xl font-bold tracking-tight text-white">
                    {currentRegion.headline}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {currentRegion.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {currentRegion.cities.map((city, idx) => (
                      <motion.div
                        key={city}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.22,
                          delay: idx * 0.04,
                          ease: EXECUTIVE_EASE,
                        }}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400/40 hover:bg-white/[0.08]"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E11D2E]" />
                        <span>{city}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" />
                  <span>{SITE_CONFIG.headOfficeAddress}</span>
                </div>
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white"
                >
                  <span>Contact Our Office</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
