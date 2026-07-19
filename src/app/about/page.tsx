import type { Metadata } from "next";
import Image from "next/image";
import { Linkedin, ArrowUpRight, Sparkles } from "lucide-react";

import teamImg from "@/assets/team.jpg";
import tcLogo from "@/tc logo.jpeg";
import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Comridge is a modern growth, distribution and digital commerce company built to help emerging brands scale sustainably.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — The Comridge",
    url: "/about",
  },
};

const values = [
  ["Growth First", "Every strategy must contribute toward measurable business growth."],
  ["Transparency", "Clear communication, honest reporting, complete visibility."],
  ["Innovation", "We adapt, test and improve as fast as markets do."],
  ["Accountability", "We own performance, execution and results."],
  ["Partnership Mindset", "We grow alongside clients, not just for them."],
  ["Performance-Driven", "Every initiative built around revenue-linked outcomes."],
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-40 md:pb-32">
        <div className="pointer-events-none absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">About Comridge</p>
          </Reveal>
          <HeadingReveal
            lines={["Building the brands", "worth watching."]}
            highlightWords={["worth", "watching."]}
            highlightClass="text-[#EC4899] italic font-normal font-display"
            className="mt-6 max-w-5xl text-6xl md:text-8xl leading-[0.98]"
          />
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-2xl text-lg text-[#831843]/90">
              The Comridge Private Limited is a modern growth, distribution and digital commerce
              company dedicated to helping emerging brands scale faster in today's highly
              competitive marketplace.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative">
        <div className="container-editorial">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border">
              <Image src={teamImg} alt="The Comridge team" fill sizes="100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-editorial py-28 md:py-40">
        <div className="grid gap-16 md:grid-cols-2 md:gap-24">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <p className="mt-6 text-3xl md:text-4xl leading-[1.15] font-display text-[#831843]">
              To empower brands with innovative growth strategies, digital commerce solutions
              and sales systems that generate sustainable revenue and long-term market success.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Our vision</p>
            <p className="mt-6 text-3xl md:text-4xl leading-[1.15] font-display text-[#831843]">
              To become Pakistan's leading growth and commerce partner for emerging brands —
              a network of successful businesses connected through innovation, technology and
              strategic execution.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="segment-white border-y border-slate-100 py-28 md:py-40">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Core values</p>
            <h2 className="mt-6 max-w-3xl text-5xl md:text-6xl leading-[1.05] font-bold text-[#831843]">
              How we <em className="italic-serif text-[#EC4899]">show up.</em>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d], i) => {
              let cardClass = "";
              let numClass = "";
              let titleClass = "";
              let descClass = "";

              if (i % 3 === 0) {
                cardClass = "card-royalblue border-0";
                numClass = "text-[#0891B2]";
                titleClass = "text-white font-bold";
                descClass = "text-[#F1EEF5]";
              } else if (i % 3 === 1) {
                cardClass = "card-white shadow-md border-slate-100";
                numClass = "text-[#EC4899]";
                titleClass = "text-[#831843] font-bold";
                descClass = "text-[#831843]/90";
              } else {
                cardClass = "card-gold border-0";
                numClass = "text-white/60";
                titleClass = "text-white font-bold";
                descClass = "text-[#e0f2fe]/90";
              }

              return (
                <Reveal key={t} delay={i * 0.04}>
                  <div className={`h-full p-8 md:p-10 rounded-[2rem] flex flex-col justify-between transition-all duration-300 ${cardClass}`}>
                    <div>
                      <span className={`font-mono text-xs font-semibold ${numClass}`}>0{i + 1}</span>
                      <h3 className={`mt-4 font-display text-2xl ${titleClass}`}>{t}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${descClass}`}>{d}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      {/* SECTION: Leadership Team */}
      <section className="py-28 md:py-40 bg-gradient-to-b from-[#831843] to-[#5c0628] text-white border-t border-white/5">
        <div className="container-editorial">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-xs font-semibold uppercase tracking-wider text-[#0891B2]">
                Our Leadership
              </span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                The minds behind <span className="inline-flex items-center gap-[0.25em] px-[0.4em] py-[0.15em] rounded-full bg-[#0891B2]/20 border border-[#0891B2]/30 text-[0.85em] font-normal italic font-display text-[#0891B2] align-middle">
                  <span className="relative inline-block h-[0.75em] w-[0.75em] rounded-full overflow-hidden border border-white/20 shrink-0">
                    <Image src={tcLogo} alt="Comridge Logo" fill className="object-cover" />
                  </span>
                  <Sparkles className="h-[0.7em] w-[0.7em] text-[#0891B2] shrink-0" />
                  your growth.
                </span>
              </h2>
              <p className="text-sm md:text-base text-[#FBCFE8] leading-relaxed max-w-sm mx-auto">
                Meet the specialists engineering your customer acquisition, checkouts, and content pipelines.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Muhammad Sultan",
                role: "Founder & Managing Director",
                bio: "10+ years engineering robust growth funnels and sales pipelines for emerging D2C brands.",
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
                bio: "Performance media acquisition lead responsible for over PKR 120M in tracked client ad spend.",
                initials: "HA",
                linkedin: "https://linkedin.com/in/hamza-abbasi-comridge"
              }
            ].map((leader, i) => {
              let cardClass = "";
              let textClass = "";
              let titleClass = "";
              let linkColor = "";

              if (i === 0) {
                cardClass = "card-royalblue border-0";
                textClass = "text-[#F1EEF5]";
                titleClass = "text-white";
                linkColor = "text-[#0891B2] hover:text-[#0e7490]";
              } else if (i === 1) {
                cardClass = "card-gold border-0";
                textClass = "text-white/85";
                titleClass = "text-white";
                linkColor = "text-white hover:underline";
              } else {
                cardClass = "card-white border-slate-100 shadow-md";
                textClass = "text-[#831843]/90";
                titleClass = "text-[#831843]";
                linkColor = "text-[#EC4899] hover:text-[#F472B6]";
              }

              return (
                <Reveal key={leader.name} delay={i * 0.08}>
                  <div className={`p-8 rounded-[2.5rem] flex flex-col justify-between h-full space-y-6 ${cardClass}`}>
                    <div className="space-y-6">
                      {/* Avatar Circle */}
                      <div className="h-16 w-16 rounded-2xl bg-white/15 border border-white/10 flex items-center justify-center font-display font-bold text-2xl tracking-tighter">
                        {leader.initials}
                      </div>
                      
                      {/* Title and Role */}
                      <div className="space-y-1">
                        <h3 className={`text-2xl font-bold tracking-tight ${titleClass}`}>{leader.name}</h3>
                        <p className="text-xs uppercase tracking-wider font-mono opacity-80 font-bold">{leader.role}</p>
                      </div>

                      {/* Bio */}
                      <p className={`text-sm leading-relaxed ${textClass}`}>{leader.bio}</p>
                    </div>

                    {/* LinkedIn Connection */}
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${linkColor} transition-colors`}
                    >
                      <Linkedin size={14} /> Connect on LinkedIn <ArrowUpRight size={12} />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-editorial py-28 md:py-40">
        <Reveal>
          <p className="eyebrow text-center">Company message</p>
        </Reveal>
        <Reveal delay={0.05}>
          <blockquote className="mx-auto mt-10 max-w-5xl text-balance text-center font-display text-3xl leading-[1.2] md:text-5xl text-[#831843]">
            <span className="text-[#0891B2]">"</span>
            The Comridge was founded on a simple belief: many great products fail not because
            they lack quality, but because they lack <em className="italic-serif text-[#0891B2]">visibility,
            positioning</em> and effective sales systems. Every partnership we build is rooted
            in trust, transparency and a shared commitment to growth.
            <span className="text-[#0891B2]">"</span>
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 text-center eyebrow text-[#831843]">— Muhammad Sultan, Founder & Managing Director</p>
        </Reveal>
      </section>

      <CTASection
        title="Grow with people who care about your numbers."
        subtitle="Book a discovery call. We'll listen first, then map the path."
      />
    </>
  );
}