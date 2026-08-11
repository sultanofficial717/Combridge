"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check, ArrowRight, Zap, Users, BarChart3, ShieldCheck, Layers, RefreshCw } from "lucide-react";
import { Reveal } from "./Reveal";

const tabs = [
  {
    id: "task-mgmt",
    title: "Dynamic Growth Funnels",
    badge: "Engineered Funnels",
    heading: "Intuitive Task & Sales System for Streamlined Growth",
    description: "Effortlessly assign, track, and prioritize social commerce checkouts and performance campaigns to keep brand scaling on schedule.",
    highlights: [
      "Automated Shopify & TikTok Shop catalog sync",
      "WhatsApp & Instagram direct checkout automations",
      "Real-time order attribution & customer retargeting",
      "Custom KPI milestones and revenue tracking dashboards"
    ],
    metric: "+214%",
    metricLabel: "Average Sales Lift in 60 Days",
    cardBg: "from-[#141419] to-[#1a1a24]"
  },
  {
    id: "collaboration",
    title: "Real-time Creator Seeding",
    badge: "Influencer Mapping",
    heading: "Real-time Creator Placements for High-Trust Conversions",
    description: "Enhance brand authority and conversion rates with curated micro-influencer placements, UGC ad content, and performance loops.",
    highlights: [
      "Vetted Pakistan & regional creator database",
      "Performance-led seeding without budget waste",
      "High-hook Reels & TikTok video studio production",
      "Direct campaign ROI mapping end-to-end"
    ],
    metric: "4.8x",
    metricLabel: "Meta & TikTok ROAS Achieved",
    cardBg: "from-[#141419] to-[#142028]"
  },
  {
    id: "workflow",
    title: "Agile Media Optimization",
    badge: "Paid Media Scale",
    heading: "Adapt Quickly to Market Shifts with Data-Driven Campaign Optimization",
    description: "Continuous automated testing of audience hooks, ad creative angles, and landing page checkouts for maximum return on spend.",
    highlights: [
      "AI-driven creative testing iterations",
      "Geographic & high-intent buyer targeting refinement",
      "Cart abandonment recovery sequences",
      "Compounding audience retargeting pools"
    ],
    metric: "3.2M+",
    metricLabel: "Attributed Audience Reach",
    cardBg: "from-[#141419] to-[#1d1828]"
  }
];

export function SapFeatureShowcase() {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section className="py-24 md:py-36 relative overflow-hidden bg-[#0a0a0c] border-t border-[#252532]">
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#b7ff33]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container-editorial relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              Product Highlights & Capabilities
            </span>
            <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
              Discover the <span className="sap-gradient-text">Remarkable Features</span> of Combridge SAP
            </h2>
            <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Explore our unified digital commerce and growth framework designed to elevate emerging brands from initial visibility to compound revenue.
            </p>
          </Reveal>
        </div>

        {/* Tab Switcher Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-[#b7ff33] text-[#0a0a0c] shadow-[0_0_25px_rgba(183,255,51,0.35)] scale-105"
                    : "bg-[#141419] border border-[#252532] text-slate-300 hover:text-white hover:border-[#b7ff33]/30"
                }`}
              >
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Content Display */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className={`sap-card p-8 md:p-12 border border-[#252532] bg-gradient-to-br ${activeTab.cardBg}`}
            >
              <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
                {/* Left Column Text Details */}
                <div className="space-y-6">
                  <span className="sap-badge text-xs">{activeTab.badge}</span>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                    {activeTab.heading}
                  </h3>
                  <p className="text-base text-slate-300 leading-relaxed">
                    {activeTab.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    {activeTab.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                        <div className="grid h-5 w-5 place-items-center rounded-full bg-[#b7ff33]/20 text-[#b7ff33] shrink-0 mt-0.5 border border-[#b7ff33]/40">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column Stat Box & Interactive Visual */}
                <div className="sap-card-featured p-8 border border-[#252532] bg-[#0a0a0c]/80 flex flex-col justify-between h-full min-h-[280px]">
                  <div className="flex items-center justify-between border-b border-[#252532] pb-4">
                    <span className="text-xs font-mono text-[#b7ff33] uppercase tracking-wider font-semibold">
                      Performance Index
                    </span>
                    <span className="flex h-2.5 w-2.5 rounded-full bg-[#b7ff33] animate-ping" />
                  </div>

                  <div className="my-6">
                    <div className="text-6xl md:text-7xl font-extrabold font-display text-white tracking-tight">
                      {activeTab.metric}
                    </div>
                    <div className="text-sm font-medium text-[#b7ff33] mt-2">
                      {activeTab.metricLabel}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#252532] flex items-center justify-between text-xs text-slate-400">
                    <span>Verified Combridge Metric</span>
                    <span className="text-slate-200 font-mono">Q1 2026</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
