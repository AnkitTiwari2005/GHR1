import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

/**
 * Displays the authentic official Global HR Solution brand logo captured
 * directly from https://globalhrsolution.in/.
 */
export function BrandLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`relative flex shrink-0 items-center justify-center ${
          isDark ? "rounded-xl bg-white p-1.5 shadow-sm" : ""
        }`}
      >
        <Image
          src="/images/global-hr-logo-mark.webp"
          alt="Global HR Solution"
          width={42}
          height={42}
          priority
          className="h-10 w-10 object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-[#064061]"
          }`}
        >
          GLOBAL HR
        </span>
        <span
          className={`mt-0.5 text-[9.5px] font-semibold tracking-[0.34em] uppercase ${
            isDark ? "text-sky-300" : "text-[#064061]/85"
          }`}
        >
          SOLUTION
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-normal ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Best HR and Payroll Management Service Providers
          </span>
        )}
      </span>
    </span>
  );
}
