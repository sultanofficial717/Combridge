"use client";

import Link from "next/link";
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
  Target,
  LineChart,
  MessageSquare,
  HelpCircle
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

const process = [
  { n: "01", t: "Brand Assessment", d: "Audit market position, digital presence and growth bottlenecks." },
  { n: "02", t: "Opportunity Analysis", d: "Audience profiling, competitor gaps and revenue potential mapping." },
  { n: "03", t: "Strategy Development", d: "A custom roadmap across branding, marketing, content and sales." },
  { n: "04", t: "Execution", d: "Content production, campaign management, community and ads." },
  { n: "05", t: "Sales Optimization", d: "Conversion, order handling and customer retention systems." },
  { n: "06", t: "Reporting", d: "Monthly reports on revenue, customers and what to do next." },
];

const faqs = [
  {
    q: "How does Comridge help brands scale sales?",
    a: "We align your digital channels. Instead of separating your content, advertising, and checkouts, we connect them into a single growth system. We handle your performance ads, creator collaborations, and storefront checkouts to make sure every visitor is funneled directly into a customer."
  },
  {
    q: "What is Social Commerce and how do you implement it?",
    a: "Social Commerce is selling products directly within social media platforms. We design and integrate native shopping setups across Instagram, TikTok, and WhatsApp, linking them to your Shopify or ERP backends so customers can checkout in one tap without leaving the social app."
  },
  {
    q: "How do you align content with paid advertising?",
    a: "Our Content Studio produces short-form videos, product films, and hooks specifically tailored for ad placements. We run creative testing matrices in Meta and TikTok campaigns, scaling high-performing hooks dynamically based on real ROAS rather than vanity engagement metrics."
  },
  {
    q: "How long does it take to see measurable growth?",
    a: "While brand positioning builds over time, paid campaigns and checkout optimizations typically show changes in customer conversion and order volumes within the first 30 days. We provide complete transparent reports on your sales dashboard monthly."
  }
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
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d4ed8]/10 border border-[#1d4ed8]/20 text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] eyebrow">
                Our Capabilities
              </span>
              <h2 className="mt-6 text-balance text-5xl md:text-7xl leading-[1.05] font-bold text-[#050e26]">
                We help you build <br />
                and scale your brand. <br />
                <span className="italic font-normal font-display text-[#1d4ed8]">All in one place!</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                  You need a partner who gets your business and covers everything. From social commerce checkouts to paid campaigns and scroll-stopping creative films, you can rely on us.
                </p>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8] hover:text-[#2563eb] transition-colors"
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
                iconClass = "bg-[#e5b842]/15 text-[#e5b842] group-hover:bg-[#e5b842] group-hover:text-[#050e26]";
                numClass = "text-[#9db2e6]/70";
                titleClass = "text-white";
                copyClass = "text-[#9db2e6]";
              } else if (i % 3 === 1) {
                cardClass = "card-white shadow-md border-slate-100";
                iconClass = "bg-[#1d4ed8]/10 text-[#1d4ed8] group-hover:bg-[#1d4ed8] group-hover:text-white";
                numClass = "text-slate-400";
                titleClass = "text-[#050e26]";
                copyClass = "text-slate-600";
              } else {
                cardClass = "card-gold border-0";
                iconClass = "bg-[#050e26]/10 text-[#050e26] group-hover:bg-[#050e26] group-hover:text-white";
                numClass = "text-[#050e26]/60";
                titleClass = "text-[#050e26]";
                copyClass = "text-[#0c1633]/90";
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
      <section className="relative overflow-hidden bg-gradient-to-b from-[#050e26] to-[#0a183d] py-28 md:py-40 border-y border-white/5">
        <div className="container-editorial">
          <div className="grid gap-16 md:grid-cols-2 md:gap-24">
            {/* The Problem (Royal Blue / Dark Themed Column) */}
            <div className="space-y-8">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-[#9db2e6]">
                  The Problem
                </span>
                <h2 className="mt-6 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  Great products <br />
                  <span className="italic font-normal font-display text-[#e5b842]">go unseen</span> every day.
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
                      <span className="font-mono text-sm text-[#e5b842] transition-transform duration-300 group-hover:scale-110">0{i + 1}</span>
                      <p className="text-base text-[#B5B5B5] leading-relaxed">{t}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* The Solution (Crisp White / Gold / Royal Blue Combo Cards Column) */}
            <div className="space-y-8">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e5b842]/20 border border-[#e5b842]/30 text-xs font-semibold uppercase tracking-wider text-[#e5b842]">
                  The Solution
                </span>
                <h2 className="mt-6 text-balance text-4xl md:text-5xl font-bold leading-tight text-white">
                  A growth partner, <br />
                  <span className="italic font-normal font-display text-[#e5b842]">not a vendor.</span>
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
                      <Check size={20} className="mt-1 text-[#2563eb] shrink-0 font-bold" />
                      <div>
                        <h3 className="text-lg font-bold text-[#050e26] tracking-tight">{t}</h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{d}</p>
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
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d4ed8]/10 border border-[#1d4ed8]/20 text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] eyebrow">
                Case Studies
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-[#050e26]">
                Real Results. <span className="italic font-normal font-display text-[#1d4ed8]">Proven Scaling.</span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto">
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
                borderQuoteClass = "border-l-2 border-[#e5b842]/45 pl-4";
                titleClass = "text-white font-bold text-2xl font-display";
                eyebrowClass = "text-[#e5b842] font-mono text-[10px] uppercase tracking-wider font-semibold";
                statClass = "text-[#e5b842] font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-white text-xs font-semibold uppercase tracking-wider mt-1";
                subStatClass = "text-[#9db2e6] text-xs font-mono mt-0.5";
                copyClass = "text-[#9db2e6] text-sm leading-relaxed";
                quoteTextClass = "text-white/95 text-sm italic leading-relaxed";
                authorClass = "text-white font-bold text-xs";
                roleClass = "text-[#9db2e6] text-[10px] uppercase tracking-wider";
              } else if (i === 1) {
                // Gold Theme
                cardClass = "card-gold border-0";
                borderQuoteClass = "border-l-2 border-[#050e26]/30 pl-4";
                titleClass = "text-[#050e26] font-bold text-2xl font-display";
                eyebrowClass = "text-slate-900 font-mono text-[10px] uppercase tracking-wider font-bold";
                statClass = "text-[#050e26] font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-[#050e26] text-xs font-bold uppercase tracking-wider mt-1";
                subStatClass = "text-slate-800 text-xs font-mono mt-0.5";
                copyClass = "text-[#0c1633]/90 text-sm leading-relaxed";
                quoteTextClass = "text-[#050e26]/95 text-sm italic leading-relaxed";
                authorClass = "text-[#050e26] font-bold text-xs";
                roleClass = "text-slate-800 text-[10px] uppercase tracking-wider";
              } else {
                // White Theme
                cardClass = "card-white border-slate-100 shadow-lg";
                borderQuoteClass = "border-l-2 border-[#1d4ed8]/30 pl-4";
                titleClass = "text-[#050e26] font-bold text-2xl font-display";
                eyebrowClass = "text-[#1d4ed8] font-mono text-[10px] uppercase tracking-wider font-semibold";
                statClass = "text-[#1d4ed8] font-extrabold text-5xl font-display leading-none";
                statLabelClass = "text-[#050e26] text-xs font-semibold uppercase tracking-wider mt-1";
                subStatClass = "text-slate-500 text-xs font-mono mt-0.5";
                copyClass = "text-slate-600 text-sm leading-relaxed";
                quoteTextClass = "text-slate-700 text-sm italic leading-relaxed";
                authorClass = "text-slate-900 font-bold text-xs";
                roleClass = "text-slate-500 text-[10px] uppercase tracking-wider";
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

      {/* SECTION 9: Our Process */}
      <section className="our-process bg-gradient-to-b from-[#0a183d] to-[#050e26] py-28 md:py-40 text-white relative border-t border-white/5">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e5b842]/20 border border-[#e5b842]/30 text-xs font-semibold uppercase tracking-wider text-[#e5b842]">
                Our Process
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                Our Growth Framework <br />
                Is Built for <span className="italic font-normal font-display text-[#e5b842]">Revenue!</span>
              </h2>
              <p className="text-base md:text-lg text-[#9db2e6] max-w-xl leading-relaxed">
                We streamline digital commerce and advertising with a structured, hassle-free approach. From initial assessment to monthly reporting, we ensure sustainable scale.
              </p>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => {
              let cardClass = "";
              let numClass = "";
              let textClass = "";
              let copyClass = "";

              if (i % 3 === 0) {
                cardClass = "card-white border-0";
                numClass = "text-[#1d4ed8]";
                textClass = "text-slate-900";
                copyClass = "text-slate-600";
              } else if (i % 3 === 1) {
                cardClass = "card-royalblue border-0";
                numClass = "text-[#e5b842]";
                textClass = "text-white";
                copyClass = "text-[#9db2e6]";
              } else {
                cardClass = "card-gold border-0";
                numClass = "text-[#050e26]/60";
                textClass = "text-slate-900";
                copyClass = "text-slate-800";
              }

              return (
                <Reveal key={p.n} delay={i * 0.05}>
                  <div className={`relative h-full p-8 md:p-10 rounded-[2rem] flex flex-col justify-between ${cardClass}`}>
                    <div>
                      <div className="flex items-baseline justify-between border-b border-current/10 pb-4 mb-6">
                        <span className={`font-display text-5xl font-bold ${numClass}`}>{p.n}</span>
                        <span className="text-xs font-mono uppercase opacity-70">Stage</span>
                      </div>
                      <h3 className={`text-xl font-bold ${textClass}`}>{p.t}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${copyClass}`}>{p.d}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: CEO Block / Founders' Message */}
      <section className="ceo-blocks py-28 md:py-40 bg-[#050e26] text-white border-t border-white/5">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] items-center">
            <Reveal>
              <div className="relative rounded-[2.5rem] overflow-hidden p-10 card-gold border-0 flex flex-col justify-between min-h-[300px]">
                <span className="font-display text-9xl text-[#050e26]/10 absolute left-6 top-2 select-none">“</span>
                <p className="text-xl md:text-2xl italic font-display text-center text-[#050e26] relative z-10 leading-relaxed font-semibold">
                  Many products fail not because they lack quality, but because they lack positioning.
                </p>
                <div className="text-center font-mono text-[10px] uppercase tracking-wider text-[#050e26]/70 mt-6 relative z-10">
                  Comridge Core Philosophy
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-[#9db2e6]">
                  A Note From Our Team
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  Most marketing issues aren't visual; <br />
                  <span className="italic font-normal font-display text-[#e5b842]">they're about flow.</span>
                </h2>
                <p className="text-base text-[#9db2e6] leading-relaxed">
                  With years of scaling digital brands, we've seen what makes shoppers buy and what makes them click away. Most digital marketing issues aren't just about spending budget; they're about alignment. At Comridge, we align content, advertising, and checkout systems to turn visibility into revenue. Let's grow your sales.
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <div className="h-10 w-10 rounded-full bg-[#e5b842] text-black font-display font-bold flex items-center justify-center text-sm">
                    TC
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">The Comridge Team</h4>
                    <p className="text-[10px] uppercase tracking-wider text-[#9db2e6]">Islamabad, Pakistan</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 11: FAQ Block */}
      <section className="faq-blocks segment-white py-28 md:py-40 relative overflow-hidden border-t border-slate-100">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div className="space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d4ed8]/10 border border-[#1d4ed8]/20 text-xs font-semibold uppercase tracking-wider text-[#1d4ed8] eyebrow">
                  Support
                </span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-[#050e26]">
                  Got Questions? <br />
                  <span className="italic font-normal font-display text-[#1d4ed8]">Let's Clear Things Up.</span>
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-sm">
                  Find answers to common questions about our social commerce setup, advertising, and operational frameworks.
                </p>
                <div className="pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm text-[#050e26] hover:bg-slate-50 transition shadow-sm font-medium"
                  >
                    See FAQ <ArrowUpRight size={14} className="text-[#1d4ed8]" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="space-y-4">
              {faqs.map((f, i) => {
                let faqCardClass = "";
                let qClass = "";
                let aClass = "";
                let iconColor = "";

                if (i % 2 === 0) {
                  faqCardClass = "card-white border-slate-100 shadow-sm";
                  qClass = "text-[#050e26]";
                  aClass = "text-slate-600";
                  iconColor = "text-[#1d4ed8]";
                } else {
                  faqCardClass = "card-royalblue border-0 shadow-sm";
                  qClass = "text-white";
                  aClass = "text-[#9db2e6]";
                  iconColor = "text-[#e5b842]";
                }

                return (
                  <Reveal key={i} delay={i * 0.05}>
                    <div className={`p-6 md:p-8 rounded-[2rem] transition-all flex gap-4 items-start ${faqCardClass}`}>
                      <HelpCircle size={20} className={`mt-1 shrink-0 ${iconColor}`} />
                      <div>
                        <h3 className={`text-lg font-bold tracking-tight ${qClass}`}>{f.q}</h3>
                        <p className={`mt-3 text-sm leading-relaxed ${aClass}`}>{f.a}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: CTA & Contact Link */}
      <CTASection secondary={{ label: "See our services", to: "/services" }} />
    </>
  );
}