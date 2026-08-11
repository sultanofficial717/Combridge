"use client";

import { ArrowUpRight, BarChart3, Megaphone, ShoppingBag, Sparkles, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function BentoCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      suppressHydrationWarning
      className={cn(
        "sap-card relative h-full w-full overflow-hidden p-6 md:p-8 flex flex-col justify-between",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

function FeatureOne() {
  const metrics = [
    { icon: ShoppingBag, label: "Social Commerce", value: "10+", source: "Platforms Mapped" },
    { icon: Megaphone, label: "Paid Media Scale", value: "24/7", source: "Account Optimization" },
    { icon: BarChart3, label: "Revenue Lift", value: "+214%", source: "Threads & Co." },
  ];

  return (
    <BentoCard className="sm:row-span-2 border border-[#252532] bg-gradient-to-b from-[#141419] to-[#0a0a0c]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="sap-badge text-[10px]">SAP Growth Engine</span>
          <h2 className="mt-3 text-2xl md:text-3xl font-display text-white font-bold tracking-tight">
            Signal, Strategy, Sales.
          </h2>
        </div>
        <span className="flex h-3 w-3 rounded-full bg-[#b7ff33] animate-ping" />
      </div>

      <div className="mt-6 grid aspect-[1.15] place-items-center rounded-2xl border border-[#252532] bg-[#0a0a0c]/80 p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#b7ff33]/5 blur-3xl pointer-events-none" />
        <div className="relative w-full max-w-[420px]">
          <div className="relative flex aspect-square items-center justify-center rounded-full border border-[#252532] bg-[#141419]/50">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#b7ff33]/40 bg-[#b7ff33]/10 animate-pulse shadow-[0_0_30px_rgba(183,255,51,0.2)]">
              <BarChart3 className="h-11 w-11 text-[#b7ff33]" />
            </div>
          </div>

          <div className="absolute left-4 top-6 rounded-xl border border-[#252532] bg-[#141419]/90 px-3.5 py-2 text-xs backdrop-blur-md">
            <div className="font-display text-lg text-white font-bold">Pakistan & Regional</div>
            <div className="text-[#b7ff33] text-xs font-mono font-semibold">+214% Revenue</div>
            <div className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Threads & Co.</div>
          </div>

          <div className="absolute right-4 bottom-6 rounded-xl border border-[#252532] bg-[#141419]/90 px-3.5 py-2 text-xs backdrop-blur-md">
            <div className="font-display text-lg text-white font-bold">GCC & Global</div>
            <div className="text-[#b7ff33] text-xs font-mono font-semibold">4.8x ROAS</div>
            <div className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Glow & Co.</div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            className="rounded-xl border border-[#252532] bg-[#141419] p-3.5 hover:border-[#b7ff33]/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <item.icon className="h-4 w-4 text-[#b7ff33]" />
              <div className="mt-2 font-display text-xl text-white font-bold">{item.value}</div>
              <p className="mt-1 text-[11px] text-slate-300 font-medium leading-tight">{item.label}</p>
            </div>
            <p className="text-[8px] font-mono text-slate-400 mt-2 uppercase tracking-wider">{item.source}</p>
          </motion.div>
        ))}
      </div>
    </BentoCard>
  );
}

function FeatureTwo() {
  return (
    <BentoCard className="border border-[#252532] bg-[#141419]">
      <div>
        <span className="sap-badge text-[10px]">Core Offerings</span>
        <div className="mt-3 text-2xl font-bold tracking-tight text-white font-display">
          Unified Growth Systems
        </div>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
          Connect audience building, content production, ad spend, and checkouts into one measurable system.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm my-4">
        <div className="rounded-xl border border-[#252532] bg-[#0a0a0c] p-3.5">
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Channels</div>
          <div className="mt-1 font-display text-2xl font-bold text-[#b7ff33]">6 Core</div>
        </div>
        <div className="rounded-xl border border-[#252532] bg-[#0a0a0c] p-3.5">
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Priority</div>
          <div className="mt-1 font-display text-2xl font-bold text-white">Revenue</div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-[#b7ff33]/30 bg-[#b7ff33]/10 p-3.5 text-sm hover:bg-[#b7ff33]/20 transition-all duration-300 cursor-pointer">
        <span className="inline-flex items-center gap-2 font-semibold text-[#b7ff33]">
          <ArrowUpRight className="h-4 w-4" />
          Brand Growth Roadmap
        </span>
        <span className="text-white text-xs font-semibold">Scale Ready</span>
      </div>
    </BentoCard>
  );
}

function FeatureThree() {
  return (
    <BentoCard className="border border-[#252532] bg-[#141419]">
      <div>
        <span className="sap-badge text-[10px]">Channel Performance</span>
        
        <div className="space-y-2.5 mt-3">
          <div className="flex items-center gap-3 rounded-xl border border-[#252532] bg-[#0a0a0c] p-3 hover:border-[#b7ff33]/30 transition-all">
            <Zap className="h-4 w-4 text-[#b7ff33] shrink-0" />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-white block">Content Discovery</span>
              <span className="text-[9px] font-mono text-slate-400 block">TikTok & Reels Seeding</span>
            </div>
            <span className="ml-auto text-xs font-bold text-[#b7ff33]">+29% Lift</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#252532] bg-[#0a0a0c] p-3 hover:border-[#b7ff33]/30 transition-all">
            <Megaphone className="h-4 w-4 text-[#b7ff33] shrink-0" />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-white block">Paid Media CAC</span>
              <span className="text-[9px] font-mono text-slate-400 block">Meta Ads Optimization</span>
            </div>
            <span className="ml-auto text-xs font-bold text-[#b7ff33]">-14% CAC</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#252532] bg-[#0a0a0c] p-3 hover:border-[#b7ff33]/30 transition-all">
            <ShoppingBag className="h-4 w-4 text-[#b7ff33] shrink-0" />
            <div className="min-w-0">
              <span className="text-xs font-semibold text-white block">Social Commerce</span>
              <span className="text-[9px] font-mono text-slate-400 block">Checkout Integrations</span>
            </div>
            <span className="ml-auto text-xs font-bold text-[#b7ff33]">+41% Sales</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}

export function HeroBento() {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 grid-rows-1 gap-4 sm:grid-cols-2 sm:grid-rows-2 lg:grid-cols-3">
      <FeatureOne />
      <FeatureTwo />
      <FeatureThree />
    </div>
  );
}
