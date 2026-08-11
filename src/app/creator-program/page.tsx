import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Sparkles, DollarSign, Users, TrendingUp } from "lucide-react";

import glowImg from "@/assets/glow.jpg";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { CreatorApplicationForm } from "@/components/site/CreatorApplicationForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: "Creator Program",
  description: "Partner with The Comridge Creator Program powered by SAP. Get paid to build with brands you love.",
  alternates: { canonical: "/creator-program" },
  openGraph: { title: "Creator Program — The Comridge", url: "/creator-program" },
};

const benefits = [
  { icon: DollarSign, t: "Paid Collaborations", d: "Sponsored briefs, performance bonuses and long-term partnerships with vetted brands." },
  { icon: Sparkles, t: "Creative Freedom", d: "Briefs, not micro-managed scripts. We hire you for your voice — then get out of the way." },
  { icon: TrendingUp, t: "Growth Support", d: "Content coaching, analytics reviews and access to production resources." },
  { icon: Users, t: "Creator Network", d: "Join a private network of Pakistan's most exciting digital creators." },
];

const eligibility = [
  "Active on at least one platform: Instagram, TikTok, YouTube or Facebook",
  "Consistent content output over the last 90 days",
  "A clear niche — fashion, lifestyle, tech, beauty, food, fitness or culture",
  "Real engagement (comments and DMs), not just follower counts",
];

const steps = [
  ["01", "Apply", "Submit the form with your socials and a short pitch."],
  ["02", "Review", "Our team reviews within 5 business days and books an intro call."],
  ["03", "Match", "We match you with brand briefs that fit your voice and audience."],
  ["04", "Create", "Produce content on your terms — we handle deliverables and prompt payment."],
];

export default function CreatorPage() {
  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28 bg-[#0a0a0c]">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[600px] rounded-full bg-[#b7ff33]/5 blur-[140px]" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: "Creators" }]} />
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              The Comridge Creator Program
            </span>
          </Reveal>
          <HeadingReveal
            lines={["Get paid to make things", "people love."]}
            highlightWords={["people", "love."]}
            highlightClass="text-[#b7ff33] italic font-normal font-display"
            className="mt-6 max-w-5xl text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-bold text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-300 leading-relaxed">
              Join a curated network of creators partnering with Pakistan's most exciting emerging brands — paid briefs, real creative freedom, and long-term collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="#apply" className="mt-8 sap-btn-lime text-sm py-3.5 px-7 font-bold">
              <span>Apply Now</span>
              <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-editorial py-16 md:py-24 border-t border-[#252532]">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Benefits</span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">What you get.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.t} delay={i * 0.05}>
                  <div className="sap-card p-6 md:p-8 flex flex-col justify-between h-full border border-[#252532] group">
                    <div>
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#b7ff33]/10 text-[#b7ff33] border border-[#b7ff33]/25 group-hover:bg-[#b7ff33] group-hover:text-[#0a0a0c] transition-all duration-300">
                        <Icon size={18} />
                      </span>
                      <h3 className="mt-6 font-display text-2xl font-bold text-white group-hover:text-[#b7ff33] transition-colors">{b.t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{b.d}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Eligibility & Process */}
      <section className="bg-[#0e0e12] border-y border-[#252532] py-20 md:py-28">
        <div className="container-editorial grid gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <Reveal>
              <span className="sap-badge">Eligibility</span>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">Who we look for.</h2>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {eligibility.map((e, i) => (
                <Reveal key={e} delay={i * 0.05}>
                  <li className="flex gap-4 border-b border-[#252532] pb-4">
                    <span className="font-mono text-sm font-bold text-[#b7ff33]">0{i + 1}</span>
                    <span className="text-base text-slate-200 font-medium leading-relaxed">{e}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal>
              <span className="sap-badge">Collaboration Process</span>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">How it works.</h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {steps.map(([n, t, d], i) => (
                <Reveal key={n} delay={i * 0.05}>
                  <div className="sap-card flex gap-6 p-6 border border-[#252532] items-center">
                    <span className="font-display text-3xl font-bold text-[#b7ff33] shrink-0 font-mono">{n}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{t}</h3>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="container-editorial py-16 md:py-24" id="apply">
        <CreatorApplicationForm />
      </section>
    </div>
  );
}
