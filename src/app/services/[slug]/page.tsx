import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { METHODOLOGY_STEPS, SITE_CONFIG } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.tagline,
    openGraph: {
      title: `${service.title} | Global HR Solution`,
      description: service.tagline,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const requestHref = `/contact-us?intent=service&services=${encodeURIComponent(
    service.title
  )}`;

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-14 text-white sm:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-white">
              Our Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-sky-300">{service.title}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em]">
                <span className="text-[#E11D2E]">{service.pillar}</span>
                <span className="text-slate-600">/</span>
                <span className="text-sky-300">{service.slaBadge}</span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                {service.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.tagline}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.statutes.map((statute) => (
                  <span
                    key={statute}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {statute}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={requestHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#BE1224]"
                >
                  <span>Request for Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/[0.08]"
                >
                  <Phone className="h-4 w-4 text-sky-300" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  fill
                  priority
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who Needs This Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#E11D2E]">
                01 / Applicability
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122]">
                Who Needs {service.shortTitle} Services?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {service.whoNeeds.intro}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {service.whoNeeds.detail}
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {service.whoNeeds.profiles.map((profile) => (
                  <SpotlightCard
                    key={profile}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2E]" />
                    <p className="text-sm font-medium leading-relaxed text-slate-800">
                      {profile}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-sky-700">
              02 / Scope &amp; Deliverables
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122]">
              What We Do
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {service.whatWeDo.map((deliverable, idx) => (
              <SpotlightCard
                key={deliverable}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="font-mono-code flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#071122] text-xs font-bold text-sky-300">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-semibold leading-relaxed text-slate-800">
                  {deliverable}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Do You Need */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[#E11D2E]">
              03 / Business Value
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122]">
              Why Do You Need {service.shortTitle} Services?
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.whyChoose.map((item) => (
              <SpotlightCard
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <ShieldCheck className="h-6 w-6 text-[#E11D2E]" />
                <h3 className="mt-4 text-lg font-bold text-[#071122]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Execution & Request CTA */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-sky-700">
                04 / Approach
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#071122]">
                How Global HR Solution Supports Your Team
              </h2>
              <div className="mt-6 space-y-4">
                {METHODOLOGY_STEPS.map((step) => (
                  <SpotlightCard
                    key={step.step}
                    className="rounded-xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <p className="font-mono-code text-xs font-bold text-[#E11D2E]">
                      Step {step.step} — {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {step.summary}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#071122] p-8 text-white shadow-xl lg:col-span-6">
              <div>
                <span className="font-mono-code text-xs font-semibold uppercase tracking-wider text-sky-300">
                  05 / Consultation Desk
                </span>
                <h2 className="mt-3 text-2xl font-extrabold">
                  Request {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Connect directly with our Noida Head &amp; Corporate Office or
                  request a tailored service proposal for your locations.
                </p>

                <div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-white/5 p-5 text-sm">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-white hover:text-sky-300"
                  >
                    <Phone className="h-4 w-4 text-[#E11D2E]" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.business}`}
                    className="flex items-center gap-2.5 break-all text-slate-200 hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                    <span>{SITE_CONFIG.emails.business}</span>
                  </a>
                  <p className="text-xs text-slate-400">
                    {SITE_CONFIG.headOfficeAddress}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={requestHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#BE1224]"
                >
                  <span>Request for Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related Practices */}
          <div className="mt-16 border-t border-slate-200 pt-10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#071122]">
                Other Services
              </h3>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D2E] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All 8 Services</span>
              </Link>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <SpotlightCard
                  key={item.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
                >
                  <Link href={`/services/${item.slug}`} className="block">
                    <p className="font-mono-code text-[11px] font-semibold uppercase text-[#E11D2E]">
                      {item.pillar}
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#071122]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                      {item.summary}
                    </p>
                  </Link>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
