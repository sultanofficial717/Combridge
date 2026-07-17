"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CarFront, ChartNoAxesColumnIncreasing, Megaphone, ShoppingBag, Utensils } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

function BentoCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[2rem] p-6 shadow-[var(--shadow-soft)] backdrop-blur-md md:p-8",
          className || "border border-border/70 bg-card/35 text-white",
        )}
        suppressHydrationWarning
        style={{ opacity: 0, transform: "translateY(24px)" }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      suppressHydrationWarning
      className={cn(
        "relative h-full w-full overflow-hidden rounded-[2rem] p-6 shadow-[var(--shadow-soft)] backdrop-blur-md md:p-8",
        className || "border border-border/70 bg-card/35 text-white",
      )}
    >
      {children}
    </motion.div>
  );
}

function FeatureOne() {
  const [mounted, setMounted] = useState(false);
  const metrics = [
    { icon: ShoppingBag, label: "Social commerce", value: "10+" },
    { icon: Megaphone, label: "Paid media campaigns", value: "24/7" },
    { icon: ChartNoAxesColumnIncreasing, label: "Revenue lift", value: "+32%" },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <BentoCard className="card-royalblue sm:row-span-2">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-mono tracking-[0.2em] text-[#e5b842] uppercase">Growth engine</p>
          <h2 className="mt-2 text-2xl md:text-3xl font-display text-white font-bold">Signal, strategy, sales.</h2>
        </div>
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#e5b842] font-semibold">
          Live
        </span>
      </div>

      <div className="mt-6 grid aspect-[1.15] place-items-center rounded-[2rem] border border-white/10 bg-[#050e26]/40 p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative w-full max-w-[420px]">
          <div className="absolute inset-x-10 top-1/2 h-px bg-gradient-to-r from-transparent via-[#e5b842]/60 to-transparent" />
          <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#e5b842]/20 bg-[#e5b842]/5 blur-2xl" />
          <div className="relative flex aspect-square items-center justify-center rounded-full border border-white/10 bg-[#050e26]/30">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#e5b842]/30 bg-[#e5b842]/10 animate-pulse">
              <ChartNoAxesColumnIncreasing className="h-11 w-11 text-[#e5b842]" />
            </div>
          </div>
          <div className="absolute left-4 top-6 rounded-2xl border border-white/10 bg-[#050e26]/80 px-3.5 py-2 text-xs backdrop-blur-md">
            <div className="font-display text-lg text-[#e5b842]">Pakistan</div>
            <div className="text-white/60 text-[10px] font-mono">+18% QoQ</div>
          </div>
          <div className="absolute right-4 bottom-6 rounded-2xl border border-white/10 bg-[#050e26]/80 px-3.5 py-2 text-xs backdrop-blur-md">
            <div className="font-display text-lg text-[#e5b842]">GCC</div>
            <div className="text-white/60 text-[10px] font-mono">+11% QoQ</div>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {metrics.map((item, index) => {
          if (!mounted) {
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
                suppressHydrationWarning
                style={{ opacity: 0, transform: "translateY(12px)" }}
              >
                <item.icon className="h-4 w-4 text-[#e5b842]" />
                <div className="mt-3 font-display text-2xl text-white font-bold">{item.value}</div>
                <p className="mt-1 text-[11px] text-white/60 font-medium">{item.label}</p>
              </div>
            );
          }

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              suppressHydrationWarning
              className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 hover:border-[#e5b842]/30 transition-all duration-300"
            >
              <item.icon className="h-4 w-4 text-[#e5b842]" />
              <div className="mt-3 font-display text-2xl text-white font-bold">{item.value}</div>
              <p className="mt-1 text-[11px] text-white/60 font-medium">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </BentoCard>
  );
}

function FeatureTwo() {
  return (
    <BentoCard className="card-white flex flex-col justify-between gap-4 border-0">
      <div>
        <p className="text-[10px] font-mono tracking-[0.2em] text-[#1d4ed8] uppercase">Core offer</p>
        <div className="mt-3 text-3xl font-black tracking-tight text-[#1d4ed8]">Revenue systems</div>
        <p className="mt-2 max-w-sm text-sm text-slate-600 leading-relaxed">
          We connect audience building, content production, ad spend and checkout flows into one
          measurable growth system.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100/50">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-mono">Channels</div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900">6</div>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 transition-colors hover:bg-slate-100/50">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-mono">Priority</div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900">Revenue</div>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-[#2563eb]/10 bg-[#2563eb]/5 p-4 text-sm hover:bg-[#2563eb]/10 transition-colors duration-300">
        <span className="inline-flex items-center gap-2 font-semibold text-[#1d4ed8]">
          <ArrowUpRight className="h-4 w-4 text-[#1d4ed8]" />
          Brand growth roadmap
        </span>
        <span className="text-slate-500 text-xs font-medium">Built for scale</span>
      </div>
    </BentoCard>
  );
}

function FeatureThree() {
  return (
    <BentoCard className="card-gold flex flex-col gap-3 border-0">
      <p className="text-[10px] font-mono tracking-[0.2em] text-[#050e26] uppercase font-bold">Top channels</p>
      
      <div className="flex w-full items-center gap-3 rounded-2xl border border-[#050e26]/10 bg-[#050e26]/5 p-4 hover:bg-[#050e26]/10 transition-all duration-300">
        <Utensils size={18} className="text-[#050e26]" />
        <span className="text-sm font-semibold text-[#050e26]">Content-led discovery</span>
        <span className="ml-auto text-sm font-bold text-emerald-800">+29%</span>
      </div>
      
      <div className="flex w-full items-center gap-3 rounded-2xl border border-[#050e26]/10 bg-[#050e26]/5 p-4 hover:bg-[#050e26]/10 transition-all duration-300">
        <CarFront size={18} className="text-[#050e26]" />
        <span className="text-sm font-semibold text-[#050e26]">Paid media efficiency</span>
        <span className="ml-auto text-sm font-bold text-rose-800">-8%</span>
      </div>
      
      <div className="flex w-full items-center gap-3 rounded-2xl border border-[#050e26]/10 bg-[#050e26]/5 p-4 hover:bg-[#050e26]/10 transition-all duration-300">
        <ShoppingBag size={18} className="text-[#050e26]" />
        <span className="text-sm font-semibold text-[#050e26]">Social commerce orders</span>
        <span className="ml-auto text-sm font-bold text-emerald-800">+41%</span>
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
