import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Global HR Solution — Head Office & Corporate Office at 7th Floor, Express Trade Tower 2, Sector 132, Noida, Uttar Pradesh 201301.",
};

export default function ContactUsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-14 text-white sm:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                Contact Us
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Get In Touch With Global HR Solution
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Ready to simplify HR compliance, industrial licensing, and
              payroll management? Reach our Business Queries or Recruitment
              desks below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-6 lg:col-span-5">
              {/* Head & Corporate Office */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
                  Head Office &amp; Corporate Office
                </span>
                <div className="mt-3 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E11D2E]" />
                  <div>
                    <p className="text-base font-bold text-[#071122]">
                      Express Trade Tower 2
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {SITE_CONFIG.headOfficeAddress}
                    </p>
                    <a
                      href="https://maps.google.com/?q=Express+Trade+Tower+2+Sector+132+Noida+Uttar+Pradesh+201301"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:underline"
                    >
                      <span>View Location on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-sky-700">
                  Get In Touch
                </span>
                <div className="mt-4 space-y-5">
                  <div className="min-w-0 rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Business Queries
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.business}`}
                      className="mt-1.5 flex items-start gap-2 break-all text-sm font-bold text-[#071122] hover:text-[#E11D2E]"
                    >
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                      <span className="min-w-0 break-all">{SITE_CONFIG.emails.business}</span>
                    </a>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#071122]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-sky-600" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>

                  <div className="min-w-0 rounded-xl bg-[#F8FAFC] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Recruitment Queries
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.emails.careers}`}
                      className="mt-1.5 flex items-start gap-2 break-all text-sm font-bold text-[#071122] hover:text-[#E11D2E]"
                    >
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                      <span className="min-w-0 break-all">{SITE_CONFIG.emails.careers}</span>
                    </a>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#071122]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-sky-600" />
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>

                  <a
                    href={`mailto:${SITE_CONFIG.emails.general}`}
                    className="flex items-start gap-2 break-all px-1 text-xs font-medium text-slate-600 hover:text-[#071122]"
                  >
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="min-w-0 break-all">General Email: {SITE_CONFIG.emails.general}</span>
                  </a>
                </div>
              </div>

              {/* Presence List */}
              <div className="rounded-2xl border border-slate-200 bg-[#071122] p-6 text-white">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-sky-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                    Our Presence Across The World
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-slate-400">India</p>
                    <ul className="mt-2 space-y-1 text-slate-200">
                      <li>• Delhi</li>
                      <li>• Noida</li>
                      <li>• Gurgaon</li>
                      <li>• Punjab</li>
                      <li>• Bengaluru</li>
                      <li>• Hyderabad</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-400">Global</p>
                    <ul className="mt-2 space-y-1 text-slate-200">
                      <li>• India</li>
                      <li>• Dubai</li>
                      <li>• USA</li>
                      <li>• UK</li>
                      <li>• Canada</li>
                      <li>• Australia</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                    Loading consultation form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
