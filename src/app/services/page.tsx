import type { Metadata } from "next";

import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { ShoppingBag, Store, Handshake, MessageCircle, Video, Megaphone, Users, LineChart, PartyPopper, Building2, Palette, Layers, Compass, Search, Rocket, TrendingUp, Headset } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Distribution, digital marketing, brand management, events, growth strategy and after-sales — an integrated stack from strategy to sale.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services — The Comridge", url: "/services" },
};

const groups = [
  {
    label: "Distribution & Sales",
    items: [
      { icon: ShoppingBag, t: "Social Commerce", d: "Selling through Instagram, TikTok, Facebook, WhatsApp, Daraz, Amazon, eBay, Shopify, Etsy, AliBaba and AliExpress. Engagement and conversion managed end-to-end." },
      { icon: Store, t: "Marketplace Management", d: "Listing optimization across online marketplaces, inventory tracking and analytics that inform pricing." },
      { icon: Handshake, t: "Direct Sales", d: "Lead generation, customer engagement, order handling and conversion optimization." },
    ],
  },
  {
    label: "Digital Marketing",
    items: [
      { icon: MessageCircle, t: "Social Media Management", d: "Content planning, scheduling, community management, engagement optimization and audience growth." },
      { icon: Video, t: "Content Creation", d: "Reels, videos, graphics and product showcases — storytelling and promotional campaigns." },
      { icon: Megaphone, t: "Paid Advertising", d: "Meta Ads acquisition and conversion campaigns, retargeting strategies and campaign scaling." },
      { icon: Users, t: "Influencer Marketing", d: "Sourcing, collaboration management, execution and performance tracking." },
      { icon: LineChart, t: "Campaign Marketing", d: "End-to-end multi-channel campaigns with A/B testing and ROI optimization." },
    ],
  },
  {
    label: "Events & Corporate Marketing",
    items: [
      { icon: PartyPopper, t: "Event Management", d: "Concept development, logistics and on-ground execution for launches, activations and exhibitions." },
      { icon: Building2, t: "Corporate Marketing", d: "B2B strategy, internal communications, stakeholder engagement and corporate positioning." },
    ],
  },
  {
    label: "Brand Management",
    items: [
      { icon: Palette, t: "Brand Management", d: "Full-cycle management of identity, voice and visual consistency. Health, reputation and sentiment monitoring." },
      { icon: Layers, t: "Brand Portfolio Management", d: "Strategic management of multiple brand lines, cross-brand synergy and market segmentation." },
      { icon: Compass, t: "Brand Positioning", d: "A unique and defensible identity — differentiation and competitive positioning frameworks." },
    ],
  },
  {
    label: "Brand Growth & Strategy",
    items: [
      { icon: Search, t: "Market Research", d: "Industry analysis, competitor intelligence, consumer insights and demand mapping." },
      { icon: Rocket, t: "Marketing Consultancy", d: "Independent strategic advisory — go-to-market, channel selection, budget and growth roadmaps." },
      { icon: TrendingUp, t: "Growth Strategy", d: "Long-term expansion aligned with objectives; scalable acquisition, retention and revenue systems." },
    ],
  },
  {
    label: "After Sales & Customer Experience",
    items: [
      { icon: Headset, t: "After Sales Services", d: "Support system design and management, feedback, complaint resolution and loyalty programmes." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-40 bg-gradient-to-b from-[#FDF2F8] to-white">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[#EC4899]/10 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow text-[#EC4899]">Services</p>
          </Reveal>
          <HeadingReveal
            lines={["An integrated suite", "of growth services."]}
            highlightWords={["integrated"]}
            className="mt-6 max-w-5xl text-6xl md:text-8xl leading-[0.98]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-[#831843]/80">
              From market entry to scalable, sustainable growth — every service is built to move
              a real business metric, not a vanity one.
            </p>
          </Reveal>
        </div>
      </section>

      {groups.map((g, gi) => {
        const isWarmSection = gi % 2 !== 0;
        const sectionClass = isWarmSection 
          ? "py-20 md:py-28 bg-[#FDF2F8] border-y border-[#FBCFE8]/40" 
          : "py-20 md:py-28 bg-white";

        return (
          <section key={g.label} className={sectionClass}>
            <div className="container-editorial">
              <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
                <Reveal>
                  <p className="eyebrow text-[#EC4899]/70">0{gi + 1}</p>
                  <h2 className="mt-4 text-balance font-display text-4xl md:text-5xl leading-[1.05] font-bold text-[#831843]">
                    {g.label}
                  </h2>
                </Reveal>
                <div className="grid gap-4 md:gap-5">
                  {g.items.map((it, i) => {
                    let itemClass = "";
                    let iconClass = "";
                    let titleClass = "";
                    let descClass = "";

                    if (isWarmSection) {
                      if (i % 2 === 0) {
                        itemClass = "card-white border-[#FBCFE8] shadow-sm";
                        iconClass = "bg-[#EC4899]/10 text-[#EC4899] group-hover:bg-[#EC4899] group-hover:text-white";
                        titleClass = "text-[#831843] font-bold";
                        descClass = "text-[#831843]/80";
                      } else {
                        itemClass = "card-royalblue border-0";
                        iconClass = "bg-white/20 text-white group-hover:bg-white group-hover:text-[#EC4899]";
                        titleClass = "text-white font-bold";
                        descClass = "text-white/80";
                      }
                    } else {
                      if (i % 2 === 0) {
                        itemClass = "bg-white border border-[#FBCFE8] hover:border-[#EC4899]/30 hover:bg-[#FDF2F8]/50 text-[#831843]";
                        iconClass = "bg-[#0891B2]/10 text-[#0891B2] group-hover:bg-[#0891B2] group-hover:text-white";
                        titleClass = "text-[#831843] font-bold";
                        descClass = "text-[#831843]/85";
                      } else {
                        itemClass = "card-gold border-0";
                        iconClass = "bg-white/20 text-white group-hover:bg-white group-hover:text-[#0891B2]";
                        titleClass = "text-white font-bold";
                        descClass = "text-white/80";
                      }
                    }

                    return (
                      <Reveal key={it.t} delay={i * 0.05}>
                        <div className={`group flex gap-6 rounded-2xl p-6 md:p-8 transition-all duration-300 ${itemClass}`}>
                          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-all duration-300 ${iconClass}`}>
                            <it.icon size={20} />
                          </span>
                          <div className="min-w-0">
                            <h3 className={`font-display text-2xl ${titleClass}`}>{it.t}</h3>
                            <p className={`mt-2 text-sm md:text-base leading-relaxed ${descClass}`}>{it.d}</p>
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
      })}

      <CTASection
        eyebrow="Get a proposal"
        title="Which service should we start with?"
        subtitle="Tell us where you are — we'll map the fastest path to visible traction."
        primary={{ label: "Request a quote", to: "/contact" }}
        secondary={{ label: "See the process", to: "/process" }}
      />
    </>
  );
}