import type { Metadata } from "next";
import Image from "next/image";

import teamImg from "@/assets/team.jpg";
import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";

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
        <div className="pointer-events-none absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-ember/20 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">About Comridge</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              Building the brands <em className="italic-serif text-ember-glow">worth watching.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-2xl text-lg text-muted-foreground">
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
            <p className="mt-6 text-3xl md:text-4xl leading-[1.15] font-display">
              To empower brands with innovative growth strategies, digital commerce solutions
              and sales systems that generate sustainable revenue and long-term market success.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Our vision</p>
            <p className="mt-6 text-3xl md:text-4xl leading-[1.15] font-display">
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
            <h2 className="mt-6 max-w-3xl text-5xl md:text-6xl leading-[1.05] font-bold text-[#050e26]">
              How we <em className="italic-serif text-[#1d4ed8]">show up.</em>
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
                numClass = "text-[#e5b842]";
                titleClass = "text-white font-bold";
                descClass = "text-[#9db2e6]";
              } else if (i % 3 === 1) {
                cardClass = "card-white shadow-md border-slate-100";
                numClass = "text-[#1d4ed8]";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-slate-600";
              } else {
                cardClass = "card-gold border-0";
                numClass = "text-[#050e26]/60";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-[#0c1633]/90";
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

      <section className="container-editorial py-28 md:py-40">
        <Reveal>
          <p className="eyebrow text-center">Company message</p>
        </Reveal>
        <Reveal delay={0.05}>
          <blockquote className="mx-auto mt-10 max-w-5xl text-balance text-center font-display text-3xl leading-[1.2] md:text-5xl">
            <span className="text-ember">"</span>
            The Comridge was founded on a simple belief: many great products fail not because
            they lack quality, but because they lack <em className="italic-serif">visibility,
            positioning</em> and effective sales systems. Every partnership we build is rooted
            in trust, transparency and a shared commitment to growth.
            <span className="text-ember">"</span>
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 text-center eyebrow">— The Comridge Team</p>
        </Reveal>
      </section>

      <CTASection
        title="Grow with people who care about your numbers."
        subtitle="Book a discovery call. We'll listen first, then map the path."
      />
    </>
  );
}