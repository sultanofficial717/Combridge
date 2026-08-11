import type { Metadata } from "next";

import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Sparkles, ShoppingBag, Store, Handshake, MessageCircle, Video, Megaphone, Users, LineChart, PartyPopper, Building2, Palette, Layers, Compass, Search, Rocket, TrendingUp, Headset } from "lucide-react";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Distribution, digital marketing, brand management, events, growth strategy and after-sales — an integrated stack powered by SAP.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services — The Comridge", url: "/services" },
};

const groups = [
  {
    label: "Distribution & Sales SAP",
    items: [
      { icon: ShoppingBag, t: "Social Commerce SAP", d: "Selling natively through Instagram, TikTok, Facebook, WhatsApp, Daraz, Amazon, eBay, Shopify, Etsy, AliBaba and AliExpress. Engagement and conversion managed end-to-end." },
      { icon: Store, t: "Marketplace Management", d: "Listing optimization across online marketplaces, automated inventory tracking and analytics that inform dynamic pricing." },
      { icon: Handshake, t: "Direct Sales Systems", d: "Lead generation, automated customer engagement, checkout handling and conversion optimization." },
    ],
  },
  {
    label: "Digital Marketing & Paid Media",
    items: [
      { icon: MessageCircle, t: "Social Media Management", d: "Content planning, scheduling, community management, engagement optimization and audience growth." },
      { icon: Video, t: "Content Studio", d: "Reels, videos, graphics and product showcases — storytelling and promotional campaigns designed for high engagement." },
      { icon: Megaphone, t: "Paid Advertising & Scale", d: "Meta and TikTok Ads acquisition campaigns, lookalike retargeting strategies and campaign scaling." },
      { icon: Users, t: "Creator Seeding", d: "Creator sourcing, collaboration management, UGC content execution and performance tracking." },
      { icon: LineChart, t: "Campaign Marketing", d: "End-to-end multi-channel campaigns with continuous A/B testing and ROI optimization." },
    ],
  },
  {
    label: "Events & Corporate Marketing",
    items: [
      { icon: PartyPopper, t: "Event Management", d: "Concept development, logistics and on-ground execution for launches, brand activations and exhibitions." },
      { icon: Building2, t: "Corporate Marketing", d: "B2B strategy, internal communications, stakeholder engagement and corporate positioning." },
    ],
  },
  {
    label: "Brand Management & Positioning",
    items: [
      { icon: Palette, t: "Brand Architecture", d: "Full-cycle management of identity, voice and visual consistency. Health, reputation and sentiment monitoring." },
      { icon: Layers, t: "Brand Portfolio Management", d: "Strategic management of multiple brand lines, cross-brand synergy and market segmentation." },
      { icon: Compass, t: "Brand Positioning", d: "A unique and defensible identity — differentiation and competitive positioning frameworks." },
    ],
  },
  {
    label: "Brand Growth & Market Strategy",
    items: [
      { icon: Search, t: "Market Research", d: "Industry analysis, competitor intelligence, consumer insights and demand mapping." },
      { icon: Rocket, t: "Marketing Consultancy", d: "Independent strategic advisory — go-to-market, channel selection, budget and growth roadmaps." },
      { icon: TrendingUp, t: "Growth Strategy", d: "Long-term expansion aligned with objectives; scalable acquisition, retention and revenue systems." },
    ],
  },
  {
    label: "After Sales & Customer Experience",
    items: [
      { icon: Headset, t: "After Sales Systems", d: "Support system design and management, feedback, complaint resolution and customer loyalty programmes." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      {/* Header Section */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 bg-[#0a0a0c]">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[#b7ff33]/5 blur-[140px]" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: "Capabilities" }]} />
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              SAP Capabilities Stack
            </span>
          </Reveal>
          <HeadingReveal
            lines={["An integrated suite", "of growth services."]}
            highlightWords={["integrated"]}
            className="mt-6 max-w-5xl text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-bold text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-300 leading-relaxed">
              From market entry to scalable, sustainable growth — every capability is built to drive real revenue metrics, not vanity impressions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Groups */}
      {groups.map((g, gi) => (
        <section key={g.label} className="py-16 md:py-24 border-t border-[#252532] bg-[#0a0a0c]">
          <div className="container-editorial">
            <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
              <Reveal>
                <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">0{gi + 1}</span>
                <h2 className="mt-3 text-balance font-display text-3xl md:text-5xl leading-[1.08] font-bold text-white">
                  {g.label}
                </h2>
              </Reveal>

              <div className="grid gap-4">
                {g.items.map((it, i) => {
                  const Icon = it.icon;
                  return (
                    <Reveal key={it.t} delay={i * 0.05}>
                      <div className="sap-card p-6 md:p-8 flex gap-6 items-start border border-[#252532] group">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#b7ff33]/10 text-[#b7ff33] border border-[#b7ff33]/25 group-hover:bg-[#b7ff33] group-hover:text-[#0a0a0c] transition-all duration-300">
                          <Icon size={20} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl md:text-2xl font-bold text-white group-hover:text-[#b7ff33] transition-colors">
                            {it.t}
                          </h3>
                          <p className="mt-2 text-sm text-slate-300 leading-relaxed">{it.d}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection
        eyebrow="Get a Strategic Proposal"
        title="Which service should we start with?"
        subtitle="Tell us where your brand is today — we'll map the fastest path to compounding revenue."
        primary={{ label: "Request a Quote", to: "/contact" }}
        secondary={{ label: "Explore Process", to: "/process" }}
      />
    </div>
  );
}