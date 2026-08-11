import type { Metadata } from "next";
import Image from "next/image";
import { Linkedin, ArrowUpRight, Sparkles } from "lucide-react";

import teamImg from "@/assets/team.jpg";
import tcLogo from "@/tc logo.jpeg";
import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Comridge is a modern growth, distribution and digital commerce company powered by SAP to help emerging brands scale sustainably.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — The Comridge",
    url: "/about",
  },
};

const values = [
  ["Growth First", "Every strategy must contribute directly toward measurable revenue growth."],
  ["Transparency", "Clear communication, honest reporting, complete data visibility."],
  ["Innovation", "We adapt, test and improve as fast as digital markets evolve."],
  ["Accountability", "We own performance, campaign execution and business results."],
  ["Partnership Mindset", "We grow alongside client brands, not just for them."],
  ["Performance-Driven", "Every initiative built around revenue-linked outcomes."],
];

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28 bg-[#0a0a0c]">
        <div className="pointer-events-none absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-[#b7ff33]/5 blur-[140px]" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: "About" }]} />
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              About Comridge SAP
            </span>
          </Reveal>
          <HeadingReveal
            lines={["Building the brands", "worth watching."]}
            highlightWords={["worth", "watching."]}
            highlightClass="text-[#b7ff33] italic font-normal font-display"
            className="mt-6 max-w-5xl text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-bold text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base md:text-lg text-slate-300 leading-relaxed">
              The Comridge Private Limited is a modern growth, distribution and digital commerce company dedicated to helping emerging brands scale faster in today's competitive marketplace.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Team Image Banner */}
      <section className="relative bg-[#0a0a0c]">
        <div className="container-editorial">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#252532] shadow-2xl">
              <Image src={teamImg} alt="The Comridge team" fill sizes="100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-editorial py-24 md:py-36">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <Reveal>
            <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Our Mission</span>
            <p className="mt-4 text-2xl md:text-4xl leading-[1.2] font-display text-white font-bold">
              To empower brands with innovative growth strategies, digital commerce checkouts, and sales systems that generate sustainable revenue and long-term market success.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Our Vision</span>
            <p className="mt-4 text-2xl md:text-4xl leading-[1.2] font-display text-white font-bold">
              To become the leading growth and commerce partner for emerging brands — a network of successful businesses connected through technology and execution.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 md:py-36 border-t border-[#252532] bg-[#0e0e12]">
        <div className="container-editorial">
          <Reveal>
            <span className="sap-badge">Core Values</span>
            <h2 className="mt-4 max-w-3xl text-4xl md:text-6xl leading-[1.08] font-bold text-white">
              How we <span className="sap-gradient-text">show up.</span>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.04}>
                <div className="sap-card p-8 rounded-2xl flex flex-col justify-between h-full border border-[#252532] group">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#b7ff33]">0{i + 1}</span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-[#b7ff33] transition-colors">{t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 md:py-36 bg-[#0a0a0c] text-white border-t border-[#252532]">
        <div className="container-editorial">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Reveal>
              <span className="sap-badge">Our Leadership</span>
              <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight text-white">
                The minds behind <span className="sap-gradient-text">your growth.</span>
              </h2>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-sm mx-auto">
                Meet the specialists engineering your customer acquisition, checkouts, and content pipelines.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Muhammad Sultan",
                role: "Founder & Managing Director",
                bio: "10+ years engineering growth funnels and sales pipelines for emerging D2C brands.",
                initials: "MS",
                linkedin: "https://linkedin.com/in/sultanofficial717"
              },
              {
                name: "Zainab Malik",
                role: "Co-Founder & Head of Social Commerce",
                bio: "Expert in native checkout flows, Shopify migrations, and automated social commerce architectures.",
                initials: "ZM",
                linkedin: "https://linkedin.com/in/zainab-malik-comridge"
              },
              {
                name: "Hamza Abbasi",
                role: "Head of Performance Marketing & Ads",
                bio: "Performance media lead responsible for over PKR 120M in tracked client ad spend.",
                initials: "HA",
                linkedin: "https://linkedin.com/in/hamza-abbasi-comridge"
              }
            ].map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.08}>
                <div className="sap-card p-8 rounded-2xl flex flex-col justify-between h-full space-y-6 border border-[#252532] group">
                  <div className="space-y-6">
                    <div className="h-16 w-16 rounded-2xl bg-[#b7ff33]/10 border border-[#b7ff33]/30 text-[#b7ff33] flex items-center justify-center font-display font-bold text-2xl tracking-tighter">
                      {leader.initials}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#b7ff33] transition-colors">{leader.name}</h3>
                      <p className="text-xs uppercase tracking-wider font-mono text-[#b7ff33] font-semibold">{leader.role}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">{leader.bio}</p>
                  </div>

                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b7ff33] hover:text-[#c0ff4c] transition-colors"
                  >
                    <Linkedin size={14} /> Connect on LinkedIn <ArrowUpRight size={12} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Block */}
      <section className="container-editorial py-24 md:py-36 border-t border-[#252532]">
        <Reveal>
          <span className="sap-badge text-center block w-max mx-auto">Company Message</span>
        </Reveal>
        <Reveal delay={0.05}>
          <blockquote className="mx-auto mt-10 max-w-5xl text-balance text-center font-display text-3xl leading-[1.2] md:text-5xl text-white font-bold">
            "The Comridge was founded on a simple belief: many great products fail not because they lack quality, but because they lack <span className="sap-gradient-text">visibility, positioning</span> and effective sales checkouts."
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 text-center font-mono text-sm text-[#b7ff33] font-semibold">— Muhammad Sultan, Founder & Managing Director</p>
        </Reveal>
      </section>

      <CTASection
        title="Grow with people who care about your numbers."
        subtitle="Book a strategic discovery call. We'll listen first, then map the fastest path to compound growth."
        primary={{ label: "Book a Call", to: "/contact" }}
      />
    </div>
  );
}