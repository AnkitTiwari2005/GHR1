"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Check,
  Factory,
  Globe2,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import {
  EXECUTIVE_EASE,
  Reveal,
  SectionHeader,
} from "@/components/MotionPrimitives";

type EntityType = "establishment" | "factory" | "retail" | "enterprise";
type Footprint = "india" | "multi-location" | "global";

const ENTITY_OPTIONS: {
  id: EntityType;
  label: string;
  desc: string;
  Icon: React.ElementType;
}[] = [
  {
    id: "establishment",
    label: "Offices, IT, Financial & Healthcare",
    desc: "Businesses operating under Shops & Establishment compliance",
    Icon: Building,
  },
  {
    id: "factory",
    label: "Factory & Industrial Facilities",
    desc: "Manufacturing, pharma, chemicals, electronics, oil & waste",
    Icon: Factory,
  },
  {
    id: "retail",
    label: "Retail, Hospitality & Event Teams",
    desc: "Fluctuating seasonal or multi-site staffing demand",
    Icon: Store,
  },
  {
    id: "enterprise",
    label: "Start-ups, M&A & Multi-Model Firms",
    desc: "New entities, structural changes, or multi-location expansion",
    Icon: Globe2,
  },
];

export function ComplianceEstimator() {
  const [entity, setEntity] = useState<EntityType>("factory");
  const [footprint, setFootprint] = useState<Footprint>("multi-location");
  const [usesContractors, setUsesContractors] = useState<boolean>(true);
  const [needsHiring, setNeedsHiring] = useState<boolean>(false);

  const result = useMemo(() => {
    const scopeItems = new Set<string>([
      "Consultation on Labour & Industrial Laws applicability",
      "EPF, ESI & Employer Professional Tax (EPT) compliance",
      "Monthly Statutory Challans, UAN & IPN generation",
      "Automated digitization of compliance documents & registers",
    ]);

    const practices: { title: string; slug: string; reason: string }[] = [];

    if (entity === "factory") {
      scopeItems.add("Factory Licenses, Topography Plans & Registration Certificates");
      scopeItems.add("Statutory Safety Committees & inspection liaison");
      scopeItems.add("75+ industrial licences, FSSAI & Legal Metrology approvals");
      practices.push({
        title: "Factory Compliance",
        slug: "factory-compliance",
        reason: "Factory Licenses, Topography Plans & Statutory Committees",
      });
      practices.push({
        title: "Industrial Licensing",
        slug: "industrial-licensing",
        reason: "More than 75 licences across central, state & civic bodies",
      });
    } else if (entity === "retail") {
      scopeItems.add("Establishment registration certificates, exemptions & displays");
      scopeItems.add("Trade licenses, signage licenses, Panchayat NOCs & FSSAI");
      practices.push({
        title: "Establishment Compliance",
        slug: "establishment-compliance",
        reason: "Branch registrations, inspections & statutory registers",
      });
      practices.push({
        title: "Industrial Licensing",
        slug: "industrial-licensing",
        reason: "Trade, signage, FSSAI & civic approvals",
      });
    } else {
      scopeItems.add("Establishment Registration Certificates & Statutory Returns");
      scopeItems.add("Minimum Wage, Gratuity, ESI, EPF & Bonus liabilities assessment");
      practices.push({
        title: "Establishment Compliance",
        slug: "establishment-compliance",
        reason: "Multi-state establishment compliance & inspection liaison",
      });
    }

    if (usesContractors) {
      scopeItems.add("Deputational contracts with no client employer-employee link");
      scopeItems.add("EPF, ESIC, TDS & Professional Tax remittances for flexi staff");
      scopeItems.add("Principal Employer compliance support as per scope");
      practices.push({
        title: "Flexi Staffing",
        slug: "flexi-staffing",
        reason: "Scalable temporary & contract workforce with compliance",
      });
    }

    practices.push({
      title: "Compliance Risk Audit",
      slug: "compliance-risk-audit",
      reason: "Assessment of Financial, Prosecution & Reputational Risks",
    });

    practices.push({
      title: "Payroll Compliance",
      slug: "payroll-compliance",
      reason: "EPF, ESI, EPT codes, UAN, IPN, KYC, Pension & EDLI support",
    });

    practices.push({
      title: "Payroll Management & Solutions",
      slug: "payroll",
      reason: "Complex pay structures, salary disbursement, MIS & CRM",
    });

    if (needsHiring) {
      scopeItems.add("Executive search, permanent placement & talent consulting");
      practices.push({
        title: "Recruitment Services",
        slug: "recruitment-services",
        reason: "Hiring across Technology, Finance, Healthcare, Manufacturing & Retail",
      });
    }

    const uniquePractices = practices.filter(
      (p, idx, arr) => arr.findIndex((x) => x.slug === p.slug) === idx
    );

    return {
      scopeItems: Array.from(scopeItems),
      practices: uniquePractices,
    };
  }, [entity, usesContractors, needsHiring]);

  const queryParams = new URLSearchParams({
    intent: "consultation",
    entity,
    footprint,
    services: result.practices.map((p) => p.title).join(", "),
  }).toString();

  return (
    <section
      id="estimator"
      className="border-y border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Scope Finder"
            title="Match Your Business to Our Compliance & HR Services"
            description="Select your industry profile and staffing needs to see applicable Global HR Solution services and statutory deliverables."
            className="max-w-2xl"
          />
        </Reveal>

        <div className="mt-10 grid overflow-hidden rounded-3xl border border-slate-200 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 bg-[#F8FAFC] p-6 sm:p-9 lg:col-span-7">
            <div>
              <label className="font-mono-code block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                1. Business Profile
              </label>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ENTITY_OPTIONS.map((opt) => {
                  const Icon = opt.Icon;
                  const selected = entity === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEntity(opt.id)}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition duration-200 ${
                        selected
                          ? "border-[#071122] bg-white shadow-sm ring-1 ring-[#071122]"
                          : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                          selected
                            ? "bg-[#071122] text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="font-mono-code block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                2. Operating Footprint
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {[
                  { id: "india", label: "Single Location (India)" },
                  { id: "multi-location", label: "Multi-State (PAN-India)" },
                  { id: "global", label: "India & Global Hubs" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFootprint(item.id as Footprint)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      footprint === item.id
                        ? "border-[#071122] bg-[#071122] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 shrink-0 text-slate-400" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Temporary, contract, or flexi staff
                    </p>
                    <p className="text-xs text-slate-500">
                      Deputational contracts, EPF/ESIC/TDS &amp; Principal Employer scope
                    </p>
                  </div>
                </div>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setUsesContractors(true)}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      usesContractors
                        ? "bg-[#071122] text-white"
                        : "text-slate-600"
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setUsesContractors(false)}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      !usesContractors
                        ? "bg-[#071122] text-white"
                        : "text-slate-600"
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Executive search or permanent placement
                  </p>
                  <p className="text-xs text-slate-500">
                    Technology, Finance, Healthcare, Manufacturing &amp; Retail hiring
                  </p>
                </div>
                <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setNeedsHiring(true)}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      needsHiring ? "bg-[#071122] text-white" : "text-slate-600"
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setNeedsHiring(false)}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      !needsHiring ? "bg-[#071122] text-white" : "text-slate-600"
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Output Panel */}
          <div className="flex flex-col justify-between bg-[#060E1D] p-6 text-white sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                  Applicable Scope
                </span>
                <motion.span
                  key={result.practices.length}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: 1 }}
                  className="font-mono-code text-xs font-semibold text-slate-300"
                >
                  {result.practices.length} Services Matched
                </motion.span>
              </div>

              <ul className="mt-5 space-y-2.5">
                <AnimatePresence initial={false}>
                  {result.scopeItems.map((item) => (
                    <motion.li
                      key={item}
                      layout
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.18, ease: EXECUTIVE_EASE }}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <p className="font-mono-code mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Recommended Practice Pages
              </p>
              <div className="mt-2.5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <AnimatePresence initial={false}>
                  {result.practices.slice(0, 5).map((practice) => (
                    <motion.div
                      key={practice.slug}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Link
                        href={`/services/${practice.slug}`}
                        className="group flex items-center justify-between py-2.5 transition"
                      >
                        <div>
                          <p className="text-xs font-bold text-white transition-colors group-hover:text-sky-300">
                            {practice.title}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {practice.reason}
                          </p>
                        </div>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-7 pt-4">
              <Link
                href={`/contact-us?${queryParams}`}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#BE1224]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
