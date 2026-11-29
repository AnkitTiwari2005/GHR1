"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22V13.25H16.44L16.88 9.84H13.5V7.66C13.5 6.67 13.78 6 15.19 6H17V2.95C16.69 2.91 15.61 2.81 14.36 2.81C11.75 2.81 9.96 4.41 9.96 7.34V9.84H7V13.25H9.96V22H13.5Z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#040914] text-slate-300">
      {/* Dual Action Cards */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
          <Link
            href="/contact-us?intent=partner"
            className="group relative bg-[#071122] p-6 transition hover:bg-[#0A162B] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-300">
                  <Globe className="h-3.5 w-3.5" />
                  01 / Partnership
                </span>
                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-sky-300">
                  Become a partner of Global HR Solution
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                  Collaborate with our pan-India compliance and payroll
                  management specialists to simplify regulatory requirements for
                  businesses of all sizes.
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition group-hover:border-[#E11D2E] group-hover:bg-[#E11D2E]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/careers"
            className="group relative bg-[#071122] p-6 transition hover:bg-[#0A162B] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-code inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-300">
                  02 / Careers
                </span>
                <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-rose-300">
                  Career Opportunities in Global HR Solution
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                  Explore open opportunities and share your resume with our HR
                  team at {SITE_CONFIG.emails.careers}.
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition group-hover:border-[#E11D2E] group-hover:bg-[#E11D2E]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              At Global HR Solution, we are dedicated to simplifying HR
              compliance and payroll management for businesses of all sizes.
              With years of industry experience.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                <span>{SITE_CONFIG.headOfficeAddress}</span>
              </div>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 font-medium text-white transition hover:text-sky-300"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.emails.general}`}
                className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{SITE_CONFIG.emails.general}</span>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              {[
                {
                  href: SITE_CONFIG.social.linkedin,
                  label: "LinkedIn",
                  Icon: LinkedInIcon,
                },
                {
                  href: SITE_CONFIG.social.twitter,
                  label: "X (Twitter)",
                  Icon: XIcon,
                },
                {
                  href: SITE_CONFIG.social.facebook,
                  label: "Facebook",
                  Icon: FacebookIcon,
                },
                {
                  href: SITE_CONFIG.social.instagram,
                  label: "Instagram",
                  Icon: InstagramIcon,
                },
                {
                  href: SITE_CONFIG.social.googleBusiness,
                  label: "Google Business Profile",
                  Icon: Globe,
                },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-slate-400">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-slate-400">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="text-slate-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/#estimator" className="text-slate-300 hover:text-white">
                  Scope Finder
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-slate-300 hover:text-white">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-slate-300 hover:text-white">
                  Career
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-slate-300 hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-slate-400">
              Newsletter
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Our comprehensive solutions guarantee accurate and timely salary
              processing, tax compliance, and benefits administration, freeing
              you to focus on your business&apos;s core objectives.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Thank you for subscribing to Global HR Solution updates.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-4 space-y-2">
                <div className="flex overflow-hidden rounded-xl border border-white/15 bg-white/5 focus-within:border-sky-400">
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address for newsletter"
                    className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex shrink-0 items-center justify-center bg-[#E11D2E] px-4 text-white transition hover:bg-[#BE1224]"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-xs text-rose-400">{errorMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms of Use
            </Link>
            <Link href="/login" className="hover:text-slate-300">
              Register/Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
