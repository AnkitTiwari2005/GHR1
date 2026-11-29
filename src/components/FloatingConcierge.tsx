"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, CalendarCheck2, MessageSquare, Phone, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingConcierge() {
  const [showTop, setShowTop] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:gap-2.5">
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-[#071122] px-4 py-3 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Free Professional Advisor
              </p>
              <p className="mt-0.5 text-sm font-bold">
                Ready To Help: {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
            <div className="space-y-1.5 p-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-[#E11D2E]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="leading-tight">Call Now</div>
                  <div className="text-xs font-normal text-slate-500">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <div className="leading-tight">WhatsApp Message</div>
                  <div className="text-xs font-normal text-slate-500">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              <Link
                href="/contact-us?intent=consultation"
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  <CalendarCheck2 className="h-4 w-4" />
                </span>
                <div>
                  <div className="leading-tight">Free Consultation</div>
                  <div className="text-xs font-normal text-slate-500">
                    Request HR compliance support
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto flex items-center gap-2">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur transition hover:border-slate-300 hover:bg-slate-50 sm:h-11 sm:w-11"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpenMenu((prev) => !prev)}
          aria-label={openMenu ? "Close contact widget" : "Open contact widget"}
          aria-expanded={openMenu}
          className="inline-flex h-9 items-center gap-2 rounded-full bg-[#071122]/95 px-3 text-xs font-semibold text-white shadow-xl ring-1 ring-white/15 backdrop-blur transition hover:bg-[#0D1B34] sm:h-11 sm:px-4"
        >
          {openMenu ? (
            <>
              <X className="h-4 w-4 text-rose-400" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Phone className="h-3.5 w-3.5 text-sky-300" />
              <span className="hidden sm:inline">Call Now</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
