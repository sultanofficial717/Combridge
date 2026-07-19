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
  Check
} from "lucide-react";

import { CTASection } from "@/components/site/CTASection";
import { HeroBento } from "@/components/site/HeroBento";
import { HeroSection } from "@/components/ui/hero-section-shadcnui";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { ScrollVideoSection } from "@/components/site/ScrollVideoSection";

const services = [
  { icon: ShoppingBag, title: "Social Commerce", copy: "Sell natively across Instagram, TikTok, WhatsApp, Daraz, Amazon, Shopify and more." },
  { icon: Megaphone, title: "Paid Media & Ads", copy: "Meta and TikTok campaigns engineered for acquisition, retargeting and scale." },
  { icon: Sparkles, title: "Content Studio", copy: "Reels, product films, graphics and storytelling that stop the scroll." },
  { icon: Users, title: "Influencer Marketing", copy: "Curated creator collabs, execution and performance tracking end-to-end." },
  { icon: BarChart3, title: "Growth Strategy", copy: "Roadmaps, market research and go-to-market plans built for revenue." },
  { icon: Calendar, title: "Events & Activations", copy: "Launches, exhibitions and corporate marketing with on-ground execution." },
];


const caseStudies = [
  {
    client: "Threads & Co.",
    niche: "D2C Apparel & Fashion",
    stat: "+214%",
    statLabel: "Sales Growth",
    subStat: "4.6x Meta Ads ROAS",
    challenge: "High cart abandonment and disconnected Shopify catalog and WhatsApp chat channels.",
    solution: "Integrated native catalog checkouts and built automated WhatsApp flow checkouts. Engineered high-hook TikTok videos through our Content Studio.",
    quote: "Comridge rebuilt our entire checkout funnel. Sales went from stagnant to scaling in 60 days.",
    author: "Zainab Malik",
    role: "Founder, Threads & Co."
  },
  {
    client: "Glow & Co. Cosmetics",
    niche: "Skincare & Wellness",
    stat: "3.8x",
    statLabel: "ROAS Scaled",
    subStat: "2.4M reach generated",
    challenge: "Struggling to build trust and acquire customers under high acquisition costs.",
    solution: "Initiated a micro-creator product seeding program mapping to focused creative ad assets, and ran lookalike retargeting loops.",
    quote: "Their influencer mapping is performance-led. We finally stopped wasting budget on empty likes.",
    author: "Hamza Abbasi",
    role: "Growth Director, Glow & Co."
  },
  {
    client: "Urban Harvest Organic",
    niche: "Organic D2C Food Systems",
    stat: "PKR 4.2M",
    statLabel: "Attributed Revenue",
    subStat: "+142% Retention lift",
    challenge: "Low customer retention rate and poor geographic targeting on Facebook Ads.",
    solution: "Re-engineered positioning for high-intent health buyers and setup post-purchase WhatsApp loyalty check-ins.",
    quote: "Our repeat purchase rates are at an all-time high. The customer experience flows are seamless.",
    author: "Sara Khan",
    role: "Head of Marketing, Urban Harvest"
  }
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1: Hero Section */}
      <HeroSection />

      {/* SECTION 2: Bento Grid Block */}
      <section className="container-editorial relative z-10 -mt-12 pb-16 md:pb-24">
        <HeroBento />
      </section>

      {/* SECTION 3: Scrolling Scaling Video Showcase */}
      <ScrollVideoSection />

      {/* SECTION 4: Services Section */}
      <section className="services-section segment-white py-28 md:py-40 relative overflow-hidden">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24 items-end">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/20 text-xs font-semibold uppercase tracking-wider text-[#EC4899] eyebrow">
                Our Capabilities
              </span>
              <h2 className="mt-6 text-balance text-5xl md:text-7xl leading-[1.05] font-bold text-[#831843]">
                We help you build <br />
                and scale your brand. <br />
                <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#EC4899]/10 border border-[#EC4899]/25 text-[0.85em] font-normal italic font-display text-[#EC4899] align-middle">
                  <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-[#FBCFE8] shrink-0">
                    <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                  </span>
                  <Sparkles className="h-[0.7em] w-[0.7em] text-[#EC4899] shrink-0" />
                  All in one place!
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-[#831843]/90 leading-relaxed max-w-xl">
                  You need a partner who gets your business and covers everything. From social commerce checkouts to paid campaigns and scroll-stopping creative films, you can rely on us.
                </p>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#EC4899] hover:text-[#F472B6] transition-colors"
                >
                  See All Services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Services Grid with alternating white/gold/royalblue cards */}
          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              let cardClass = "";
              let iconClass = "";
              let numClass = "";
              let titleClass = "";
              let copyClass = "";

              if (i % 3 === 0) {
                cardClass = "card-royalblue border-0";
                iconClass = "bg-[#0891B2]/15 text-[#0891B2] group-hover:bg-[#0891B2] group-hover:text-white";
                numClass = "text-[#FBCFE8]/70";
                titleClass = "text-white";
                copyClass = "text-[#F1EEF5]";
              } else if (i % 3 === 1) {
                cardClass = "card-white shadow-md border-slate-100";
                iconClass = "bg-[#EC4899]/10 text-[#EC4899] group-hover:bg-[#EC4899] group-hover:text-white";
                numClass = "text-[#EC4899]";
                titleClass = "text-[#831843]";
                copyClass = "text-[#831843]/90";
              } else {
                cardClass = "card-gold border-0";
                iconClass = "bg-white/10 text-white group-hover:bg-white group-hover:text-[#0891B2]";
                numClass = "text-white/60";
                titleClass = "text-white";
                copyClass = "text-[#e0f2fe]/90";
              }

              return (
                <Reveal key={s.title} delay={i * 0.05}>
                  <div className={`group h-full p-8 md:p-10 rounded-[2rem] flex flex-col justify-between ${cardClass}`}>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300 ${iconClass}`}>
                          <s.icon size={20} />
                        </span>
                        <span className={`font-mono text-xs font-semibold ${numClass}`}>0{i + 1}</span>
                      </div>
                      <h3 className={`mt-8 text-2xl font-bold tracking-tight ${titleClass}`}>{s.title}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${copyClass}`}>{s.copy}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Moving Marquee */}
      <Marquee items={["Social Commerce", "Brand Growth", "Content Studio", "Paid Media", "Sales Systems", "Market Research"]} />

      {/* SECTION 6: Problem & Solution Alignment */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#831843] to-[#5c0628] py-28 md:py-40 border-y border-white/5">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-2 md:gap-24">
            {/* The Problem (Burgundy / Dark Themed Column) */}
            <div className="space-y-8">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-[#FBCFE8]">
                  The Problem
                </span>
                <h2 className="mt-6 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  Great products <br />
                  <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-[0.85em] font-normal italic font-display text-[#0891B2] align-middle">
                    <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-white/20 shrink-0">
                      <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                    </span>
                    <Sparkles className="h-[0.7em] w-[0.7em] text-[#0891B2] shrink-0" />
                    go unseen
                  </span>{" "}
                  every day.
                </h2>
              </Reveal>

              <div className="space-y-6">
                {[
                  "You've built a product worth buying — but visibility and positioning haven't caught up.",
                  "Content, ads and social channels feel scattered instead of stacking toward sales.",
                  "Building an in-house marketing team is expensive, slow and hard to hold accountable.",
                ].map((t, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <div className="flex gap-4 border-t border-white/5 pt-6 group">
                      <span className="font-mono text-sm text-[#0891B2] transition-transform duration-300 group-hover:scale-110">0{i + 1}</span>
                      <p className="text-base text-[#F1EEF5] leading-relaxed">{t}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* The Solution (Crisp White / Cyan / Pink Combo Cards Column) */}
            <div className="space-y-8">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-xs font-semibold uppercase tracking-wider text-[#0891B2]">
                  The Solution
                </span>
                <h2 className="mt-6 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  A growth partner, <br />
                  <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-[0.85em] font-normal italic font-display text-[#0891B2] align-middle">
                    <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-white/20 shrink-0">
                      <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                    </span>
                    <Sparkles className="h-[0.7em] w-[0.7em] text-[#0891B2] shrink-0" />
                    not a vendor.
                  </span>
                </h2>
              </Reveal>

              <div className="space-y-4">
                {[
                  ["Revenue Impact", "Every strategy tied to real business outcomes — not vanity metrics."],
                  ["Conversion Tune-up", "We fix the leaks between attention and purchase."],
                  ["Market Domination", "New channels, new geographies, new audiences — deliberately."],
                  ["Compounding Growth", "Systems that keep scaling after we've handed them off."],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={i * 0.06}>
                    <div className="card-white flex items-start gap-4 p-5 rounded-2xl border-0 shadow-lg">
                      <Check size={20} className="mt-1 text-[#EC4899] shrink-0 font-bold" />
                      <div>
                        <h3 className="text-lg font-bold text-[#831843] tracking-tight">{t}</h3>
                        <p className="mt-1 text-xs text-[#831843]/90 leading-relaxed">{d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Case Studies Section */}
      <section className="case-studies-section segment-white py-28 md:py-40 relative overflow-hidden border-t border-slate-100">
        <div className="container-editorial">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EC4899]/10 border border-[#EC4899]/20 text-xs font-semibold uppercase tracking-wider text-[#EC4899] eyebrow">
                Case Studies
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#831843]">
                Real Results. <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#EC4899]/10 border border-[#EC4899]/25 text-[0.85em] font-normal italic font-display text-[#EC4899] align-middle">
                  <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-[#FBCFE8] shrink-0">
                    <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                  </span>
                  <Sparkles className="h-[0.7em] w-[0.7em] text-[#EC4899] shrink-0" />
                  Proven Scaling.
                </span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-[#831843]/90 leading-relaxed max-w-xl mx-auto">
                We design and execute integrated growth funnels that drive sales, not just impressions. Take an inside look at how we scale brands.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {caseStudies.map((cs, i) => {
              let cardClass = "";
              let borderQuoteClass = "";
              let titleClass = "";
              let eyebrowClass = "";
              let statClass = "";
              let statLabelClass = "";
              let subStatClass = "";
              let copyClass = "";
              let quoteTextClass = "";
              let authorClass = "";
              let roleClass = "";

              if (i === 0) {
                // Royal Blue Theme
                cardClass = "card-royalblue border-0";
                borderQuoteClass = "border-l-2 border-[#0891B2]/45 pl-4";
                titleClass = "text-white font-bold text-2xl font-display";
                eyebrowClass = "text-[#0891B2] font-mono text-[10px] uppercase tracking-wider font-semibold";
                statClass = "text-[#0891B2] font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-white text-xs font-semibold uppercase tracking-wider mt-1";
                subStatClass = "text-[#FBCFE8] text-xs font-mono mt-0.5";
                copyClass = "text-[#F1EEF5] text-sm leading-relaxed";
                quoteTextClass = "text-white/95 text-sm italic leading-relaxed";
                authorClass = "text-white font-bold text-xs";
                roleClass = "text-[#FBCFE8] text-[10px] uppercase tracking-wider";
              } else if (i === 1) {
                // Gold Theme
                cardClass = "card-gold border-0";
                borderQuoteClass = "border-l-2 border-white/30 pl-4";
                titleClass = "text-white font-bold text-2xl font-display";
                eyebrowClass = "text-white/80 font-mono text-[10px] uppercase tracking-wider font-bold";
                statClass = "text-white font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-white text-xs font-bold uppercase tracking-wider mt-1";
                subStatClass = "text-white/70 text-xs font-mono mt-0.5";
                copyClass = "text-white/90 text-sm leading-relaxed";
                quoteTextClass = "text-white text-sm italic leading-relaxed";
                authorClass = "text-white font-bold text-xs";
                roleClass = "text-white/80 text-[10px] uppercase tracking-wider";
              } else {
                // White Theme
                cardClass = "card-white border-slate-100 shadow-lg";
                borderQuoteClass = "border-l-2 border-[#EC4899]/30 pl-4";
                titleClass = "text-[#831843] font-bold text-2xl font-display";
                eyebrowClass = "text-[#EC4899] font-mono text-[10px] uppercase tracking-wider font-semibold";
                statClass = "text-[#EC4899] font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-[#831843] text-xs font-semibold uppercase tracking-wider mt-1";
                subStatClass = "text-[#831843]/80 text-xs font-mono mt-0.5";
                copyClass = "text-[#831843]/90 text-sm leading-relaxed";
                quoteTextClass = "text-[#831843] text-sm italic leading-relaxed";
                authorClass = "text-[#831843] font-bold text-xs";
                roleClass = "text-[#EC4899] text-[10px] uppercase tracking-wider font-semibold";
              }

              return (
                <Reveal key={cs.client} delay={i * 0.08}>
                  <div className={`p-8 md:p-10 rounded-[2.5rem] flex flex-col justify-between h-full space-y-8 ${cardClass}`}>
                    {/* Card Header & Main Stat */}
                    <div className="space-y-6">
                      <div className="flex flex-col gap-1">
                        <span className={eyebrowClass}>{cs.niche}</span>
                        <h3 className={titleClass}>{cs.client}</h3>
                      </div>
                      
                      {/* Metric Banner */}
                      <div className="flex flex-col border-y border-current/10 py-4">
                        <span className={statClass}>{cs.stat}</span>
                        <span className={statLabelClass}>{cs.statLabel}</span>
                        <span className={subStatClass}>{cs.subStat}</span>
                      </div>

                      {/* Details */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-80 mb-1">Challenge</h4>
                          <p className={copyClass}>{cs.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-80 mb-1">Solution</h4>
                          <p className={copyClass}>{cs.solution}</p>
                        </div>
                      </div>
                    </div>

                    {/* Attributed Testimonial Quote */}
                    <div className={`space-y-4 pt-4 border-t border-current/10 ${borderQuoteClass}`}>
                      <p className={quoteTextClass}>"{cs.quote}"</p>
                      <div className="flex flex-col">
                        <span className={authorClass}>{cs.author}</span>
                        <span className={roleClass}>{cs.role}</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>


      {/* SECTION 10: CEO Block / Founders' Message */}
      <section className="ceo-blocks py-28 md:py-40 bg-[#831843] text-white border-t border-white/5">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] items-center">
            <Reveal>
              <div className="relative rounded-[2.5rem] overflow-hidden p-10 card-gold border-0 flex flex-col justify-between min-h-[300px]">
                <span className="font-display text-9xl text-white/10 absolute left-6 top-2 select-none">“</span>
                <p className="text-xl md:text-2xl italic font-display text-center text-white relative z-10 leading-relaxed font-semibold">
                  Many products fail not because they lack quality, but because they lack positioning.
                </p>
                <div className="text-center font-mono text-[10px] uppercase tracking-wider text-white/70 mt-6 relative z-10">
                  Comridge Core Philosophy
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-[#FBCFE8]">
                  A Note From Our Team
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  Most marketing issues aren't visual; <br />
                  <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-[0.85em] font-normal italic font-display text-[#0891B2] align-middle mt-2">
                    <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-white/20 shrink-0">
                      <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                    </span>
                    <Sparkles className="h-[0.7em] w-[0.7em] text-[#0891B2] shrink-0" />
                    they're about flow.
                  </span>
                </h2>
                <p className="text-base text-[#FBCFE8] leading-relaxed">
                  With years of scaling digital brands, we've seen what makes shoppers buy and what makes them click away. Most digital marketing issues aren't just about spending budget; they're about alignment. At Comridge, we align content, advertising, and checkout systems to turn visibility into revenue. Let's grow your sales.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="h-10 w-10 rounded-full bg-[#0891B2] text-white font-display font-bold flex items-center justify-center text-sm">
                    MS
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Muhammad Sultan</h4>
                    <p className="text-[10px] uppercase tracking-wider text-[#FBCFE8]">Founder & MD, Islamabad</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 12: CTA & Contact Link */}
      <CTASection secondary={{ label: "See our services", to: "/services" }} />
    </>
  );
}