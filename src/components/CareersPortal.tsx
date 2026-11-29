"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Mail,
  Upload,
  X,
} from "lucide-react";
import { CAREER_ROLES, type CareerRole } from "@/data/careers";
import { SITE_CONFIG } from "@/data/site";

function CareersPortalInner({ initialRole }: { initialRole: string }) {
  const [expandedId, setExpandedId] = useState<string>(initialRole);
  const [applyingRole, setApplyingRole] = useState<CareerRole | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#071122]">Join Us</h2>
          <p className="mt-1 text-sm text-slate-600">
            Share Resume At{" "}
            <a
              href={`mailto:${SITE_CONFIG.emails.careers}`}
              className="font-bold text-[#E11D2E] hover:underline"
            >
              {SITE_CONFIG.emails.careers}
            </a>
          </p>
        </div>

        <a
          href={`mailto:${SITE_CONFIG.emails.careers}`}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#071122] transition hover:border-slate-300"
        >
          <Mail className="h-4 w-4 text-[#E11D2E]" />
          <span>{SITE_CONFIG.emails.careers}</span>
        </a>
      </div>

      {/* Role Cards */}
      <div className="mt-8 space-y-4">
        {CAREER_ROLES.map((role) => {
          const isOpen = expandedId === role.id;
          const hasDetails =
            role.whatWeOffer.length > 0 ||
            role.responsibilities.length > 0 ||
            role.qualifications.length > 0;

          return (
            <div
              key={role.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? "" : role.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono-code inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#E11D2E]">
                    <Briefcase className="h-3 w-3" />
                    Open Position
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[#071122]">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{role.summary}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-bold text-[#071122]">
                    {isOpen ? "Hide Details" : "View Details"}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180 text-[#E11D2E]" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-slate-100 bg-[#F8FAFC]"
                  >
                    <div className="p-6 sm:p-8">
                  {hasDetails ? (
                    <div className="grid gap-8 md:grid-cols-3">
                      <div>
                        <h4 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
                          What We Offer
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {role.whatWeOffer.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#071122]">
                          Role and Responsibilities
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {role.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#071122]">
                          Qualifications
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {role.qualifications.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-slate-700">
                      Interested candidates for{" "}
                      <strong>{role.title}</strong> are invited to share their
                      resume directly at{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.emails.careers}`}
                        className="font-bold text-[#E11D2E] underline"
                      >
                        {SITE_CONFIG.emails.careers}
                      </a>{" "}
                      or submit an application below.
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                    <p className="text-xs text-slate-600">
                      Share Resume At{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.emails.careers}?subject=${encodeURIComponent(
                          `Application: ${role.title}`
                        )}`}
                        className="font-bold text-[#071122] underline"
                      >
                        {SITE_CONFIG.emails.careers}
                      </a>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setApplyingRole(role);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#BE1224]"
                    >
                      <span>Apply for {role.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {applyingRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
            onClick={() => setApplyingRole(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Apply for ${applyingRole.title}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-[#071122] px-6 py-4 text-white">
                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-sky-300">
                    Career Application
                  </p>
                  <h3 className="text-lg font-bold">{applyingRole.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  aria-label="Close application modal"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="p-6 text-center sm:p-8">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-xl font-extrabold text-[#071122]">
                    Application Ready for {applyingRole.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Thank you, <strong>{fullName}</strong>. Click below to send
                    your application directly to{" "}
                    <strong>{SITE_CONFIG.emails.careers}</strong>.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.emails.careers}?subject=${encodeURIComponent(
                        `Application: ${applyingRole.title} - ${fullName}`
                      )}&body=${encodeURIComponent(
                        `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nResume File: ${
                          resumeName || "Please attach resume"
                        }\n\nSummary:\n${note}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#BE1224]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send to {SITE_CONFIG.emails.careers}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setApplyingRole(null)}
                      className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4 p-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Resume / CV Reference
                    </label>
                    <label className="mt-1 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600 hover:border-[#071122]">
                      <span className="inline-flex items-center gap-2 truncate">
                        <Upload className="h-4 w-4 text-[#E11D2E]" />
                        {resumeName || "Select Resume file (PDF / DOCX)"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) =>
                          setResumeName(e.target.files?.[0]?.name ?? "")
                        }
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Experience Summary
                    </label>
                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Briefly describe your experience..."
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#E11D2E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#BE1224]"
                  >
                    Prepare Application
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CareersPortal() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") ?? CAREER_ROLES[0].id;
  return <CareersPortalInner key={initialRole} initialRole={initialRole} />;
}
