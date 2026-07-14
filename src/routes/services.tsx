import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import {
  ShoppingBag, Store, Handshake, MessageCircle, Video, Megaphone,
  Users, LineChart, PartyPopper, Building2, Palette, Layers, Compass,
  Search, Rocket, TrendingUp, Headset,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — The Comridge" },
      { name: "description", content: "Distribution, digital marketing, brand management, events, growth strategy and after-sales — an integrated stack from strategy to sale." },
      { property: "og:title", content: "Services — The Comridge" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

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

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-40">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-ember/20 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">Services</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              An <em className="italic-serif text-ember-glow">integrated</em> suite of growth services.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
              From market entry to scalable, sustainable growth — every service is built to move
              a real business metric, not a vanity one.
            </p>
          </Reveal>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.label} className={`py-20 md:py-28 ${gi % 2 ? "bg-card border-y border-border" : ""}`}>
          <div className="container-editorial">
            <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
              <Reveal>
                <p className="eyebrow">0{gi + 1}</p>
                <h2 className="mt-4 text-balance font-display text-4xl md:text-5xl leading-[1.05]">
                  {g.label}
                </h2>
              </Reveal>
              <div className="grid gap-4 md:gap-5">
                {g.items.map((it, i) => (
                  <Reveal key={it.t} delay={i * 0.05}>
                    <div className="group flex gap-6 rounded-2xl border border-border p-6 md:p-8 transition hover:border-ember hover:bg-background">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/10 text-ember transition group-hover:bg-ember group-hover:text-primary-foreground">
                        <it.icon size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl">{it.t}</h3>
                        <p className="mt-2 text-sm text-muted-foreground md:text-base">{it.d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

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
