"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  Factory,
  FileSpreadsheet,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { SERVICES, type ServicePillar } from "@/data/services";
import {
  EXECUTIVE_EASE,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const FILTER_OPTIONS: ("All" | ServicePillar)[] = [
  "All",
  "Compliance & Audit",
  "Payroll & Staffing",
  "Licensing & Talent",
];

const ICON_BY_SLUG: Record<string, React.ElementType> = {
  "compliance-risk-audit": ShieldCheck,
  "establishment-compliance": Building2,
  "factory-compliance": Factory,
  "payroll-compliance": FileSpreadsheet,
  payroll: Calculator,
  "industrial-licensing": Award,
  "flexi-staffing": Users,
  "recruitment-services": UserCheck,
};

export function PracticeShowcase() {
  const [filter, setFilter] = useState<"All" | ServicePillar>("All");

  const visibleServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.pillar === filter);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              index="01"
              eyebrow="Our Services"
              title="Comprehensive HR Compliance, Payroll & Workforce Solutions"
              description="With years of industry experience, our team provides domain-specific services helping businesses operate smoothly in accordance with regulatory requirements."
              className="max-w-2xl"
            />

            <div
              className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1"
              role="tablist"
              aria-label="Filter services by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      active ? "text-white" : "text-slate-600 hover:text-[#071122]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="practiceFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#071122]"
                      />
                    )}
                    <span className="relative z-10">
                      {option === "All" ? "All 8 Services" : option}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Architectural 1px Hairline Bento Frame */}
        <motion.div
          layout
          className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-xs sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service, idx) => {
              const Icon = ICON_BY_SLUG[service.slug] ?? ShieldCheck;
              return (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EXECUTIVE_EASE }}
                  className="bg-white"
                >
                  <SpotlightCard
                    spotlightColor="rgba(14, 165, 233, 0.08)"
                    className="group flex h-full flex-col justify-between p-7 transition-colors duration-200 hover:bg-slate-50/60"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-code text-[11px] font-semibold tracking-wider text-slate-400">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <Icon className="h-5 w-5 text-slate-400 transition-colors duration-200 group-hover:text-[#E11D2E]" />
                      </div>

                      <h3 className="mt-5 text-[17px] font-bold tracking-tight text-[#071122] transition-colors group-hover:text-[#E11D2E]">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-7 pt-4">
                      <p className="text-[11.5px] font-medium leading-relaxed text-slate-400">
                        {service.statutes.slice(0, 3).join(" · ")}
                      </p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#071122] transition group-hover:text-[#E11D2E]"
                      >
                        <span>View scope</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-500">
            Covering Establishment, Factory, Payroll, Licensing, Staffing &amp;
            Recruitment across India.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071122] transition hover:text-[#E11D2E]"
          >
            <span>Compare All 8 Services</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
