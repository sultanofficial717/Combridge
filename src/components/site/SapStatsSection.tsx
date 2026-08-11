"use client";

import { Reveal } from "./Reveal";
import { Zap, ShieldCheck, Award, Headphones, ArrowRight, Sparkles } from "lucide-react";

const stats = [
  { value: "5.6M +", label: "Attributed Impressions", sub: "Cross-channel brand reach" },
  { value: "3.2k +", label: "Active Campaigns", sub: "Executed & scaled" },
  { value: "4.9 / 5", label: "Client Satisfaction", sub: "Verified performance rating" },
];

const reasons = [
  {
    icon: Zap,
    title: "Innovative Solutions",
    description: "Cutting-edge social commerce checkout & paid media tools built for modern emerging brands.",
  },
  {
    icon: Headphones,
    title: "Reliable Support",
    description: "Dedicated performance strategist and creative team ensuring smooth campaign operations.",
  },
  {
    icon: Award,
    title: "Proven Results",
    description: "Track record of scaling D2C sales from stagnant growth to 4x+ return on ad spend.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Security",
    description: "Robust data handling, direct catalog integrations, and full financial channel transparency.",
  },
];

export function SapStatsSection() {
  return (
    <section className="py-24 md:py-36 relative overflow-hidden bg-[#0a0a0c]">
      <div className="container-editorial">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] items-center">
          {/* Left Column: Heading & Large Counters */}
          <div className="space-y-8">
            <Reveal>
              <span className="sap-badge inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
                Why Combridge SAP
              </span>
              <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Choose Combridge for <span className="sap-gradient-text">Seamless Brand Scaling</span>
              </h2>
              <p className="text-base text-slate-400 leading-relaxed max-w-lg">
                Opt for our unified growth solutions to revolutionize positioning, sales checkouts, and customer acquisition effortlessly.
              </p>
            </Reveal>

            {/* Counters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#252532]">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div>
                    <div className="text-4xl md:text-5xl font-extrabold font-display text-[#b7ff33] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-sm font-semibold text-white mt-1">{stat.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{stat.sub}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: 4 Value Proposition Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} delay={i * 0.06}>
                  <div className="sap-card p-6 md:p-8 h-full flex flex-col justify-between group">
                    <div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#b7ff33]/10 text-[#b7ff33] border border-[#b7ff33]/25 group-hover:bg-[#b7ff33] group-hover:text-[#0a0a0c] transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="mt-6 text-xl font-bold text-white tracking-tight group-hover:text-[#b7ff33] transition-colors">
                        {reason.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
