import React from "react";
import { SECTORS } from "@/data/site";

export function DualMarquee() {
  const items = [...SECTORS, ...SECTORS];

  return (
    <div className="marquee-group overflow-hidden border-b border-slate-200 bg-white py-3.5">
      <div className="marquee-mask flex items-center">
        <div className="animate-marquee flex items-center gap-8">
          {items.map((sector, idx) => (
            <span
              key={`sec-${idx}-${sector}`}
              className="font-mono-code inline-flex shrink-0 items-center gap-4 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-slate-500"
            >
              <span className="h-1 w-1 rounded-full bg-[#E11D2E]" />
              <span>{sector}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
