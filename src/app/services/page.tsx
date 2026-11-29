import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PracticeShowcase } from "@/components/PracticeShowcase";
import { ComplianceEstimator } from "@/components/ComplianceEstimator";
import { Reveal } from "@/components/MotionPrimitives";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Global HR Solution's 8 services: Compliance Risk Audit, Establishment Compliance, Factory Compliance, Recruitment Services, Payroll Compliance, Industrial Licensing, Flexi Staffing, and Payroll.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-16 text-white sm:py-22">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                Our Services Directory
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              End-to-End HR Compliance, Licensing, Payroll &amp; Staffing
              Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              With years of industry experience, Global HR Solution provides
              comprehensive domain-specific solutions helping businesses operate
              smoothly and in accordance with regulatory requirements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact-us?intent=consultation"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#BE1224]"
              >
                <span>Request for Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#matrix"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.08]"
              >
                <span>Compare Service Scope</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PracticeShowcase />

      {/* Practice Comparison Matrix */}
      <section id="matrix" className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#E11D2E]">
              Service Matrix
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122]">
              All 8 Services at a Glance
            </h2>
          </Reveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-[#071122] text-xs uppercase tracking-wider text-slate-200">
                <tr>
                  <th className="px-5 py-4 font-semibold">Service</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Key Compliance Areas</th>
                  <th className="px-5 py-4 font-semibold">Focus</th>
                  <th className="px-5 py-4 text-right font-semibold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {SERVICES.map((service) => (
                  <tr
                    key={service.slug}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4 font-bold text-[#071122]">
                      {service.title}
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold text-slate-600">
                      {service.pillar}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.statutes.slice(0, 3).map((act) => (
                          <span
                            key={act}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
                          >
                            {act}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        {service.slaBadge}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D2E] hover:underline"
                      >
                        <span>View</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ComplianceEstimator />
    </>
  );
}
