"use client";

import { Sparkles } from "lucide-react";

export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden bg-[#0a0a0c] border-y border-[#252532] py-6 z-10">
      <div
        className="flex gap-12 whitespace-nowrap animate-marquee"
      >
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl md:text-4xl font-bold text-white tracking-tight">
            <span>{t}</span>
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#b7ff33] shadow-[0_0_10px_#b7ff33]" />
          </span>
        ))}
      </div>
    </div>
  );
}
