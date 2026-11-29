"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SearchModal } from "@/components/SearchModal";
import { SERVICES, type ServicePillar } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

const PILLARS: ServicePillar[] = [
  "Compliance & Audit",
  "Payroll & Staffing",
  "Licensing & Talent",
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setMegaOpen = (open: boolean) => setMegaOpenPath(open ? pathname : null);
  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Single clean architectural navigation bar */}
        <div
          className={`border-b transition-all duration-200 ${
            scrolled
              ? "border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-md"
              : "border-slate-200/70 bg-white"
          }`}
        >
          <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                aria-label="Global HR Solution Home"
                className="shrink-0 focus:outline-none"
              >
                <BrandLogo variant="light" />
              </Link>

              {/* Desktop links */}
              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-1 lg:flex"
              >
                <div
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href="/services"
                    onClick={() => setMegaOpen(false)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                      pathname.startsWith("/services")
                        ? "bg-slate-100 text-[#071122]"
                        : "text-slate-600 hover:bg-slate-50 hover:text-[#071122]"
                    }`}
                  >
                    <span>Our Services</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        megaOpen
                          ? "rotate-180 text-[#E11D2E]"
                          : "text-slate-400"
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full z-50 w-[760px] pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                          <div className="grid grid-cols-3 gap-6 p-6">
                            {PILLARS.map((pillar) => {
                              const items = SERVICES.filter(
                                (s) => s.pillar === pillar
                              );
                              return (
                                <div key={pillar}>
                                  <p className="font-mono-code mb-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                    {pillar}
                                  </p>
                                  <ul className="space-y-1">
                                    {items.map((service) => (
                                      <li key={service.slug}>
                                        <Link
                                          href={`/services/${service.slug}`}
                                          onClick={() => setMegaOpen(false)}
                                          className="group block rounded-xl p-2.5 transition hover:bg-slate-50"
                                        >
                                          <div className="flex items-center justify-between">
                                            <span className="text-[13px] font-semibold text-slate-900 group-hover:text-[#E11D2E]">
                                              {service.shortTitle}
                                            </span>
                                            <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 opacity-0 transition group-hover:opacity-100 group-hover:text-[#E11D2E]" />
                                          </div>
                                          <p className="mt-0.5 line-clamp-1 text-[11.5px] text-slate-500">
                                            {service.slaBadge}
                                          </p>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-3">
                            <div className="flex items-center gap-4 text-xs text-slate-500">
                              <a
                                href={SITE_CONFIG.phoneHref}
                                className="font-medium text-slate-700 hover:text-[#071122]"
                              >
                                {SITE_CONFIG.phoneDisplay}
                              </a>
                              <span className="text-slate-300">•</span>
                              <a
                                href={`mailto:${SITE_CONFIG.emails.general}`}
                                className="hover:text-[#071122]"
                              >
                                {SITE_CONFIG.emails.general}
                              </a>
                            </div>
                            <Link
                              href="/services"
                              onClick={() => setMegaOpen(false)}
                              className="text-xs font-bold text-[#E11D2E] hover:underline"
                            >
                              View All 8 Services →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {[
                  { href: "/about-us", label: "About Us" },
                  { href: "/insights", label: "Blogs" },
                  { href: "/careers", label: "Career" },
                  { href: "/contact-us", label: "Contact Us" },
                ].map((link) => {
                  const active =
                    pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                        active
                          ? "bg-slate-100 text-[#071122]"
                          : "text-slate-600 hover:bg-slate-50 hover:text-[#071122]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 xl:inline">
                  ⌘K
                </kbd>
              </button>

              <Link
                href="/login"
                className="hidden rounded-lg px-3 py-2 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#071122] sm:inline-flex"
              >
                Register/Login
              </Link>

              <Link
                href="/contact-us?intent=consultation"
                className="hidden rounded-lg bg-[#071122] px-4 py-2 text-[13px] font-semibold text-white shadow-xs transition hover:bg-[#10203D] sm:inline-flex"
              >
                Free Consultation
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-b border-slate-200 bg-white shadow-xl lg:hidden"
            >
              <div className="max-h-[82vh] space-y-1.5 overflow-y-auto px-4 py-4">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <span>Our Services (8 Practices)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180 text-[#E11D2E]" : ""
                    }`}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="ml-3 space-y-1 border-l border-slate-200 pl-3">
                    <Link
                      href="/services"
                      className="block rounded-lg px-3 py-2 text-sm font-bold text-[#E11D2E]"
                    >
                      All Services Overview →
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}

                {[
                  { href: "/about-us", label: "About Us" },
                  { href: "/insights", label: "Blogs" },
                  { href: "/careers", label: "Career" },
                  { href: "/contact-us", label: "Contact Us" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3 py-2.5 text-base font-semibold text-slate-900 hover:bg-slate-50"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="grid grid-cols-2 gap-2.5 pt-3">
                  <Link
                    href="/login"
                    className="flex items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-800"
                  >
                    Register/Login
                  </Link>
                  <Link
                    href="/contact-us?intent=consultation"
                    className="flex items-center justify-center rounded-xl bg-[#071122] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Free Consultation
                  </Link>
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-2 font-semibold text-slate-900"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E11D2E]" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.general}`}
                    className="mt-1.5 flex items-center gap-2"
                  >
                    <Mail className="h-3.5 w-3.5 text-sky-600" />
                    {SITE_CONFIG.emails.general}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
