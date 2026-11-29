import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Cpu, ShieldCheck } from "lucide-react";
import { PresenceAndMethodology } from "@/components/PresenceAndMethodology";
import {
  CountUpMetric,
  Reveal,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { ABOUT_METRICS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by Akhilesh Dubey, Global HR Solution provides automated labour, industrial, and financial compliance solutions across India.",
};

export default function AboutUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-16 text-white sm:py-22">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                  Our Company • 22+ Years of Effort
                </span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
                Pioneering End-to-End Labour, Industrial &amp; Financial
                Compliance.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                Global HR Solution was established in the early years of the new
                millennium when the seeds of mainstream compliance were just
                being sown — inspired by compliance industry veteran{" "}
                <strong className="font-semibold text-white">
                  {SITE_CONFIG.founder}
                </strong>{" "}
                to assure 100% compliance across every domain.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#BE1224]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <SpotlightCard
                spotlightColor="rgba(14, 165, 233, 0.14)"
                className="flex items-center justify-center rounded-3xl border border-white/15 bg-white p-8 shadow-2xl"
              >
                <Image
                  src="/images/global-hr-logo-full.webp"
                  alt="Global HR Solution official logo"
                  width={320}
                  height={320}
                  priority
                  className="h-auto w-64 object-contain transition duration-300 hover:scale-105"
                />
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Authentic Scale Metrics */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
            {ABOUT_METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between px-4 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                  <div>
                    <p className="font-display text-3xl font-extrabold tracking-tight text-[#071122] sm:text-4xl">
                      <CountUpMetric value={item.value} />
                    </p>
                    <p className="mt-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E11D2E]">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Transformation */}
      <section className="bg-[#F8FAFC] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/executive-advisory.webp"
                  alt="Global HR Solution leadership and compliance advisory team"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#E11D2E]">
                Our Company
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122]">
                From Inception to a PAN-Indian Compliance Leader
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Global HR Solution was established in the early years of the new
                millennium when the seeds of mainstream compliance were just
                being sown. Compliance was not a popular concept among the
                general populace, and businesses dealing with the government or
                legal duties occupied the market. The scenario inspired{" "}
                <strong className="font-semibold text-[#071122]">
                  {SITE_CONFIG.founder}
                </strong>
                , a compliance industry veteran, to enhance clients&apos; existing
                models and set the tone for procedures necessary to assure 100%
                compliance.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                With a goal of offering end-to-end compliance services, it
                developed domain-specific services, assisting businesses with
                the necessary licenses and registrations under each domain. After
                22 years of effort and numerous challenges, the firm now holds a
                leading position in labour, industrial, and financial compliance
                solutions with a PAN-Indian presence and automated compliance
                solutions that digitize required compliance documents.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    Icon: Cpu,
                    title: "Automated Compliance",
                    desc: "Automated compliance solutions to lessen strain and digitize required documents.",
                  },
                  {
                    Icon: Building2,
                    title: "PAN-Indian Presence",
                    desc: "Sustained rapport with registering authorities at central, state, and civic levels.",
                  },
                  {
                    Icon: ShieldCheck,
                    title: "End-to-End Scope",
                    desc: "Domain-specific licenses, registrations, payroll, and staffing compliance.",
                  },
                ].map(({ Icon, title, desc }) => (
                  <SpotlightCard
                    key={title}
                    className="rounded-xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Icon className="h-5 w-5 text-[#E11D2E]" />
                    <p className="mt-2 text-sm font-bold text-[#071122]">
                      {title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {desc}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <PresenceAndMethodology />
    </>
  );
}
