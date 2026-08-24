"use client";

import Link from "next/link";
import Image from "next/image";
import tcLogo from "@/tc logo.jpeg";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Megaphone,
  Sparkles,
  BarChart3,
  Users,
  Calendar,
  Check,
  Zap,
  ShieldCheck,
  Award
} from "lucide-react";

import { CTASection } from "@/components/site/CTASection";
import { HeroBento } from "@/components/site/HeroBento";
import { HeroSection } from "@/components/ui/hero-section-shadcnui";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { ScrollVideoSection } from "@/components/site/ScrollVideoSection";
import { SapFeatureShowcase } from "@/components/site/SapFeatureShowcase";
import { SapStatsSection } from "@/components/site/SapStatsSection";

const services = [
  { icon: ShoppingBag, title: "Social Commerce SAP", copy: "Sell natively across Instagram, TikTok, WhatsApp, Shopify and Amazon with automated checkouts." },
  { icon: Megaphone, title: "Paid Media & Ads", copy: "Meta and TikTok campaigns engineered for acquisition, retargeting, and ROAS scale." },
  { icon: Sparkles, title: "Content Studio", copy: "Reels, product films, graphics and high-hook storytelling that stop the scroll." },
  { icon: Users, title: "Creator Seeding", copy: "Curated micro-influencer placements, execution, and performance tracking end-to-end." },
  { icon: BarChart3, title: "Growth Strategy", copy: "Roadmaps, market research, and go-to-market plans built for compounding revenue." },
  { icon: Calendar, title: "Events & Activations", copy: "Brand launches, exhibitions, and corporate marketing with on-ground execution." },
];

const caseStudies = [
  {
    client: "Threads & Co.",
    niche: "D2C Apparel & Fashion",
    stat: "+214%",
    statLabel: "Sales Growth",
    subStat: "4.6x Meta Ads ROAS",
    challenge: "High cart abandonment and disconnected catalog and WhatsApp checkouts.",
    solution: "Integrated native catalog checkouts and automated WhatsApp flow checkouts. Engineered high-hook TikTok videos through our Content Studio.",
    quote: "Comridge SAP rebuilt our entire checkout funnel. Sales went from stagnant to scaling in 60 days.",
    author: "Zainab Malik",
    role: "Founder, Threads & Co."
  },
  {
    client: "Glow & Co. Cosmetics",
    niche: "Skincare & Wellness",
    stat: "3.8x",
    statLabel: "ROAS Scaled",
    subStat: "3.2M reach generated",
    challenge: "Struggling to build trust and acquire customers under high acquisition costs.",
    solution: "Initiated a micro-creator seeding program mapped to focused ad creative assets, and ran lookalike retargeting loops.",
    quote: "Their influencer mapping is performance-led. We finally stopped wasting budget on empty impressions.",
    author: "Hamza Abbasi",
    role: "Growth Director, Glow & Co."
  },
  {
    client: "Urban Harvest Organic",
    niche: "Organic D2C Food Systems",
    stat: "PKR 4.2M",
    statLabel: "Attributed Revenue",
    subStat: "+142% Retention Lift",
    challenge: "Low customer retention rate and poor geographic targeting on social channels.",
    solution: "Re-engineered positioning for high-intent health buyers and setup post-purchase WhatsApp loyalty check-ins.",
    quote: "Our repeat purchase rates are at an all-time high. The customer experience flows are completely seamless.",
    author: "Sara Khan",
    role: "Head of Marketing, Urban Harvest"
  }
];

export default function HomePage() {
  return (
    <div className="bg-[#0a0a0c] text-white overflow-hidden">
      {/* SECTION 1: Hero Section with SAP Styling */}
      <HeroSection />

      {/* SECTION 2: Bento Grid Block */}
      <section className="container-editorial relative z-10 -mt-12 pb-16 md:pb-24">
        <HeroBento />
      </section>

      {/* SECTION 3: Scrolling Scaling Video Showcase */}
      <ScrollVideoSection />

      {/* SECTION 4: SAP Feature Showcase (Interactive Tabs) */}
      <SapFeatureShowcase />

      {/* SECTION 5: Capabilities & Services Grid */}
      <section className="services-section py-28 md:py-36 relative overflow-hidden bg-[#0a0a0c] border-t border-[#252532]">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24 items-end">
            <Reveal>
              <span className="sap-badge inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
                Unleashing Power Through Features
              </span>
              <h2 className="mt-4 text-balance text-4xl md:text-6xl lg:text-7xl leading-[1.05] font-bold text-white">
                We help you build <br />
                and scale your brand. <br />
                <span className="sap-gradient-text inline-flex items-center gap-[0.25em] align-middle mt-2">
                  <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-[#b7ff33]/40 shrink-0">
                    <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                  </span>
                  All in one SAP platform!
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl">
                  You need a partner who gets your business and covers everything — from social commerce checkouts to paid campaigns and scroll-stopping creative films.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#b7ff33] hover:text-[#c0ff4c] transition-colors"
                >
                  See All Capabilities
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Services Grid with SAP Dark Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.05}>
                  <div className="sap-card p-8 md:p-10 flex flex-col justify-between h-full group border border-[#252532]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#b7ff33]/10 text-[#b7ff33] border border-[#b7ff33]/25 group-hover:bg-[#b7ff33] group-hover:text-[#0a0a0c] transition-all duration-300">
                          <Icon size={20} />
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-500">0{i + 1}</span>
                      </div>
                      <h3 className="mt-8 text-2xl font-bold tracking-tight text-white group-hover:text-[#b7ff33] transition-colors">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{s.copy}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: SAP Marquee */}
      <Marquee items={["Social Commerce SAP", "Brand Growth", "Content Studio", "Paid Media Scale", "Creator Seeding", "Market Research"]} />

      {/* SECTION 7: SAP Stats Section */}
      <SapStatsSection />

      {/* SECTION 8: Problem & Solution Alignment */}
      <section className="relative overflow-hidden bg-[#0e0e12] py-28 md:py-36 border-y border-[#252532]">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-2 md:gap-24">
            {/* The Problem */}
            <div className="space-y-8">
              <Reveal>
                <span className="sap-badge">The Problem</span>
                <h2 className="mt-4 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  Great products <br />
                  <span className="sap-gradient-text">go unseen</span> every day.
                </h2>
              </Reveal>

              <div className="space-y-6">
                {[
                  "You've built a product worth buying — but visibility and positioning haven't caught up.",
                  "Content, ads and social channels feel scattered instead of stacking toward sales.",
                  "Building an in-house marketing team is expensive, slow and hard to hold accountable.",
                ].map((t, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="flex gap-4 border-t border-[#252532] pt-6 group">
                      <span className="font-mono text-sm text-[#b7ff33] font-bold">0{i + 1}</span>
                      <p className="text-base text-slate-300 leading-relaxed">{t}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* The Solution */}
            <div className="space-y-8">
              <Reveal>
                <span className="sap-badge">The Solution</span>
                <h2 className="mt-4 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  A growth partner, <br />
                  <span className="sap-gradient-text">not a vendor.</span>
                </h2>
              </Reveal>

              <div className="space-y-4">
                {[
                  ["Revenue Impact", "Every strategy tied to real business outcomes — not vanity metrics."],
                  ["Conversion Tune-up", "We fix the leaks between attention and purchase checkouts."],
                  ["Market Domination", "New channels, new geographies, new audiences — deliberately."],
                  ["Compounding Growth", "Systems that keep scaling after we've handed them off."],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={i * 0.06}>
                    <div className="sap-card flex items-start gap-4 p-5 border border-[#252532]">
                      <Check size={20} className="mt-1 text-[#b7ff33] shrink-0 font-bold" />
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{t}</h3>
                        <p className="mt-1 text-xs text-slate-300 leading-relaxed">{d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Case Studies Section */}
      <section className="case-studies-section py-28 md:py-36 relative overflow-hidden bg-[#0a0a0c] border-t border-[#252532]">
        <div className="container-editorial">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Reveal>
              <span className="sap-badge">Proven Results</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                Real Results. <span className="sap-gradient-text">Proven Scaling.</span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto">
                We design and execute integrated growth funnels that drive sales, not just impressions.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.client} delay={i * 0.08}>
                <div className="sap-card p-8 md:p-10 flex flex-col justify-between h-full space-y-8 border border-[#252532]">
                  <div className="space-y-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-[#b7ff33] font-mono text-[11px] uppercase tracking-wider font-semibold">
                        {cs.niche}
                      </span>
                      <h3 className="text-white font-bold text-2xl font-display">{cs.client}</h3>
                    </div>
                    
                    <div className="flex flex-col border-y border-[#252532] py-4">
                      <span className="text-[#b7ff33] font-extrabold text-5xl font-display leading-none">
                        {cs.stat}
                      </span>
                      <span className="text-white text-xs font-semibold uppercase tracking-wider mt-2">
                        {cs.statLabel}
                      </span>
                      <span className="text-slate-400 text-xs font-mono mt-0.5">{cs.subStat}</span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold text-slate-400">Challenge</h4>
                        <p className="text-slate-300 leading-relaxed mt-0.5">{cs.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#b7ff33]">Solution</h4>
                        <p className="text-slate-300 leading-relaxed mt-0.5">{cs.solution}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#252532] border-l-2 border-l-[#b7ff33] pl-4">
                    <p className="text-slate-200 text-sm italic leading-relaxed">"{cs.quote}"</p>
                    <div className="flex flex-col">
                      <span className="text-white font-bold text-xs">{cs.author}</span>
                      <span className="text-[#b7ff33] text-[10px] font-mono uppercase">{cs.role}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: Founder Message Block */}
      <section className="ceo-blocks py-28 md:py-36 bg-[#0a0a0c] text-white border-t border-[#252532]">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] items-center">
            <Reveal>
              <div className="sap-card p-10 border border-[#252532] flex flex-col justify-between min-h-[300px] relative">
                <span className="font-display text-9xl text-[#b7ff33]/10 absolute left-6 top-2 select-none pointer-events-none">“</span>
                <p className="text-xl md:text-2xl italic font-display text-center text-white relative z-10 leading-relaxed font-semibold">
                  Many products fail not because they lack quality, but because they lack positioning.
                </p>
                <div className="text-center font-mono text-[10px] uppercase tracking-wider text-[#b7ff33] mt-6 relative z-10 font-bold">
                  Comridge Core Philosophy
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-6">
                <span className="sap-badge">A Note From Our Team</span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                  Most marketing issues aren't visual; <br />
                  <span className="sap-gradient-text">they're about flow.</span>
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  With years of scaling digital brands, we've seen what makes shoppers buy and what makes them click away. Most digital marketing issues aren't just about spending budget; they're about alignment. At Comridge, we align content, advertising, and checkout systems to turn visibility into revenue.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="h-10 w-10 rounded-full bg-[#b7ff33] text-[#0a0a0c] font-display font-bold flex items-center justify-center text-sm shadow-[0_0_15px_rgba(183,255,51,0.4)]">
                    TC
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Team Comridge</h4>
                    <p className="text-[10px] uppercase tracking-wider text-[#b7ff33] font-mono font-semibold">Growth & Strategy Team, Islamabad</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 11: SAP Final CTA */}
      <CTASection secondary={{ label: "Explore Capabilities", to: "/services" }} />
    </div>
  );
}