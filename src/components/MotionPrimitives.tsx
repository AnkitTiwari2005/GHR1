"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";

export const EXECUTIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#064061] via-[#0EA5E9] to-[#E11D2E]"
    />
  );
}

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(14, 165, 233, 0.075)",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spotlight-color", spotlightColor);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpMetricProps {
  value: string;
  className?: string;
}

export function CountUpMetric({ value, className = "" }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const match = value.match(/^([\d,.]+)(.*)$/);
  const targetNum = match ? parseFloat(match[1].replace(/,/g, "")) : NaN;
  const hasDecimal = match ? match[1].includes(".") : false;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!inView || Number.isNaN(targetNum)) return;

    const controls = animate(0, targetNum, {
      duration: 1.2,
      ease: EXECUTIVE_EASE,
      onUpdate: (latest) => {
        if (hasDecimal) {
          setDisplay(`${latest.toFixed(1)}${suffix}`);
        } else {
          setDisplay(`${Math.round(latest).toLocaleString("en-US")}${suffix}`);
        }
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [inView, targetNum, hasDecimal, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.42, delay, ease: EXECUTIVE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
}

/**
 * Restrained editorial section header replacing repetitive pill badges across the site.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  dark = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span
          className={`font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-sky-300" : "text-[#E11D2E]"
          }`}
        >
          {index} / {eyebrow}
        </span>
        <span
          className={`h-px w-12 ${dark ? "bg-white/20" : "bg-slate-300"}`}
        />
      </div>
      <h2
        className={`mt-3 text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl ${
          dark ? "text-white" : "text-[#071122]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
