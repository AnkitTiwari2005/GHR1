"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  CountUpMetric,
  EXECUTIVE_EASE,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

const PRACTICE_TABS = [
  {
    id: "audit",
    label: "Compliance",
    title: "Compliance Risk Audit & Establishment Governance",
    href: "/services/compliance-risk-audit",
    summary:
      "Applicability assessment and criticality scoring across Financial, Prosecution, and Reputational Risks for multi-location enterprises.",
    items: [
      {
        num: "01",
        title: "Labour & Industrial Laws",
        detail: "Start-ups, M&A, closures & varied business models",
      },
      {
        num: "02",
        title: "Statutory Liabilities",
        detail: "Minimum Wage, Gratuity, ESI, EPF & Bonus assessments",
      },
      {
        num: "03",
        title: "Establishment Support",
        detail: "Registrations, Statutory Registers & Inspection liaison",
      },
    ],
  },
  {
    id: "payroll",
    label: "Payroll",
    title: "Payroll Compliance & Management Solutions",
    href: "/services/payroll-compliance",
    summary:
      "Meticulous Indian payroll processing and statutory compliance backed by exclusive CRM support and automation tools.",
    items: [
      {
        num: "01",
        title: "Statutory Codes & IDs",
        detail: "EPF, ESI, EPT codes plus UAN & IPN generation",
      },
      {
        num: "02",
        title: "Monthly Challans & Benefits",
        detail: "KYC updation, account transfers, Pension & EDLI",
      },
      {
        num: "03",
        title: "Complex Pay Structures",
        detail: "Salary disbursement, MIS & confidential systems",
      },
    ],
  },
  {
    id: "licensing",
    label: "75+ Licences",
    title: "Factory Compliance & Industrial Licensing",
    href: "/services/industrial-licensing",
    summary:
      "Covering more than 75 licences across central, state, municipal, corporation, and panchayat registering authorities.",
    items: [
      {
        num: "01",
        title: "Factory Licenses & Plans",
        detail: "Topography plans, registrations & Statutory Committees",
      },
      {
        num: "02",
        title: "Industrial & Civic Approvals",
        detail: "Trade, Signage, Panchayat NOCs & FSSAI compliance",
      },
      {
        num: "03",
        title: "Certifications & Liaison",
        detail: "Legal Metrology Certifications & inspection support",
      },
    ],
  },
  {
    id: "staffing",
    label: "Staffing",
    title: "Flexi Staffing & Recruitment Services",
    href: "/services/flexi-staffing",
    summary:
      "Adaptable contract staffing with full statutory remittances alongside executive search and permanent placement.",
    items: [
      {
        num: "01",
        title: "Deputational Contracts",
        detail: "Short-term, fixed-term & non-core workforce flexibility",
      },
      {
        num: "02",
        title: "Zero Client Co-Employment",
        detail: "EPF, ESIC, TDS & PT handled under our governance",
      },
      {
        num: "03",
        title: "Executive & Lateral Hiring",
        detail: "Technology, Finance, Healthcare, Manufacturing & Retail",
      },
    ],
  },
] as const;

const AUTO_ROTATE_MS = 6000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = PRACTICE_TABS[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PRACTICE_TABS.length);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="relative overflow-hidden bg-[#040A17] text-white">
      {/* Atmospheric architectural video backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-video-poster.webp"
          alt="Global HR Solution executive boardroom consultation"
          fill
          priority
          className="hidden object-cover object-center opacity-45 motion-reduce:block"
          sizes="100vw"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-video-poster.webp"
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-45 motion-reduce:hidden"
        >
          <source src="/videos/hero-boardroom.webm" type="video/webm" />
          <source src="/videos/hero-boardroom.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#040A17] via-[#040A17]/86 to-[#040A17]/52" />
        <div className="bg-grid-dark absolute inset-0 opacity-60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:pt-10 lg:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EXECUTIVE_EASE }}
              className="flex items-center gap-3"
            >
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                Global HR Solution • 22+ Years
              </span>
              <span className="h-px w-10 bg-white/20" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EXECUTIVE_EASE }}
              className="mt-3.5 text-4xl font-extrabold leading-[1.07] tracking-[-0.03em] text-white sm:text-5xl lg:text-[52px]"
            >
              Your Partner in{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-white bg-clip-text text-transparent">
                HR Compliance &amp; Payroll Management.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EXECUTIVE_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Bridging Opportunities, Empowering Careers, Everywhere. Simplifying
              labour compliance, 75+ industrial licences, payroll management,
              flexi staffing, and recruitment for businesses of all sizes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EXECUTIVE_EASE }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact-us?intent=consultation"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-950/40 transition hover:-translate-y-0.5 hover:bg-[#BE1224]"
              >
                <span>Free Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                <span>Explore Our Services</span>
              </Link>
            </motion.div>

            {/* Hairline-divided verified metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EXECUTIVE_EASE }}
              className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-5"
            >
              <div className="pr-4">
                <p className="font-mono-code text-xl font-bold text-white sm:text-2xl">
                  <CountUpMetric value="2,000+" />
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">
                  Partner Enterprises
                </p>
              </div>
              <div className="px-4 sm:px-6">
                <p className="font-mono-code text-xl font-bold text-sky-300 sm:text-2xl">
                  <CountUpMetric value="60,000+" />
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">
                  Service Enterprises
                </p>
              </div>
              <div className="pl-4 sm:pl-6">
                <p className="font-mono-code text-xl font-bold text-white sm:text-2xl">
                  <CountUpMetric value="1,000+" />
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">
                  Multinational Factories
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Practice Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EXECUTIVE_EASE }}
            className="lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.12)"
              className="rounded-2xl border border-white/15 bg-[#081224]/92 shadow-2xl backdrop-blur-xl"
            >
              {/* Subtle top progress indicator while cycling */}
              <div className="h-[2px] w-full bg-white/5">
                {!paused && (
                  <motion.div
                    key={`hero-bar-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: AUTO_ROTATE_MS / 1000,
                      ease: "linear",
                    }}
                    className="h-full origin-left bg-gradient-to-r from-sky-400 to-[#E11D2E]"
                  />
                )}
              </div>

              {/* Clean Header */}
              <div className="flex items-center justify-between px-6 pb-2.5 pt-4">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Practice Overview
                </span>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 transition hover:text-white"
                >
                  <span>All 8 Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Minimal Underline Tabs */}
              <div
                className="grid grid-cols-4 border-b border-white/10 px-4"
                role="tablist"
                aria-label="Practice overview categories"
              >
                {PRACTICE_TABS.map((tab, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveIndex(idx);
                        setPaused(true);
                      }}
                      className={`relative py-2.5 text-center text-xs font-semibold transition ${
                        active
                          ? "text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span>{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="heroUnderline"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-sky-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EXECUTIVE_EASE }}
                  >
                    <h2 className="text-lg font-bold tracking-tight text-white">
                      {current.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {current.summary}
                    </p>

                    <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                      {current.items.map((item) => (
                        <div
                          key={item.num}
                          className="flex items-start gap-3.5 py-2.5"
                        >
                          <span className="font-mono-code pt-0.5 text-[11px] font-semibold text-sky-400">
                            {item.num}
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-white">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-slate-400">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <Link
                        href={current.href}
                        className="group inline-flex items-center gap-1.5 text-xs font-bold text-white transition hover:text-sky-300"
                      >
                        <span>Explore {current.label} Scope</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-slate-400 transition hover:text-white"
                      >
                        <Phone className="h-3 w-3 text-[#E11D2E]" />
                        <span>{SITE_CONFIG.phoneDisplay}</span>
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
