import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Sparkles, DollarSign, Users, TrendingUp } from "lucide-react";

import glowImg from "@/assets/glow.jpg";
import { Reveal } from "@/components/site/Reveal";
import { CreatorApplicationForm } from "@/components/site/CreatorApplicationForm";

export const metadata: Metadata = {
  title: "Creator Program",
  description: "Partner with The Comridge Creator Program. Get paid to build with brands you love — briefs, payouts, growth support.",
  alternates: { canonical: "/creator-program" },
  openGraph: { title: "Creator Program — The Comridge", url: "/creator-program" },
};

const benefits = [
  { icon: DollarSign, t: "Paid collaborations", d: "Sponsored briefs, performance bonuses and long-term partnerships with vetted brands." },
  { icon: Sparkles, t: "Creative freedom", d: "Briefs, not scripts. We hire you for your voice — then get out of the way." },
  { icon: TrendingUp, t: "Growth support", d: "Content coaching, analytics reviews and access to production resources." },
  { icon: Users, t: "Community", d: "Join a private network of Pakistan's most exciting creators." },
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
  ["04", "Create", "Produce content on your terms — we handle deliverables and payment."],
];

export default function CreatorPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-24 md:pt-40 md:pb-32">
        <Image src={glowImg} alt="" fill sizes="100vw" className="pointer-events-none object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">The Comridge Creator Program</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              Get paid to make things <em className="italic-serif text-ember-glow">people love.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
              Join a curated network of creators partnering with Pakistan's most exciting emerging
              brands — paid briefs, real creative freedom and long-term collaborations.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a href="#apply" className="mt-10 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground transition hover:bg-ember-glow">
              Apply now <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="container-editorial py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-[1fr_2fr] md:gap-24">
          <Reveal>
            <p className="eyebrow text-[#1d4ed8]">Benefits</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] font-bold text-white">What you get.</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {benefits.map((b, i) => {
              let cardClass = "";
              let iconClass = "";
              let titleClass = "";
              let descClass = "";

              if (i === 0 || i === 3) {
                cardClass = "card-royalblue border-0";
                iconClass = "bg-[#e5b842]/15 text-[#e5b842] group-hover:bg-[#e5b842] group-hover:text-[#050e26]";
                titleClass = "text-white font-bold";
                descClass = "text-[#9db2e6]";
              } else if (i === 1) {
                cardClass = "card-gold border-0";
                iconClass = "bg-[#050e26]/10 text-[#050e26] group-hover:bg-[#050e26] group-hover:text-white";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-[#0c1633]/90";
              } else {
                cardClass = "card-white border-slate-100 shadow-md";
                iconClass = "bg-[#1d4ed8]/10 text-[#1d4ed8] group-hover:bg-[#1d4ed8] group-hover:text-white";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-slate-600";
              }

              return (
                <Reveal key={b.t} delay={i * 0.05}>
                  <div className={`group h-full rounded-[2rem] p-6 md:p-8 flex flex-col justify-between transition-all duration-300 ${cardClass}`}>
                    <div>
                      <span className={`grid h-11 w-11 place-items-center rounded-xl transition-all duration-300 ${iconClass}`}>
                        <b.icon size={18} />
                      </span>
                      <h3 className={`mt-6 font-display text-2xl ${titleClass}`}>{b.t}</h3>
                      <p className={`mt-2 text-sm leading-relaxed ${descClass}`}>{b.d}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="segment-white border-y border-slate-100 py-24 md:py-32">
        <div className="container-editorial grid gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">Eligibility</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] font-bold text-[#050e26]">Who we look for.</h2>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {eligibility.map((e, i) => (
                <Reveal key={e} delay={i * 0.05}>
                  <li className="flex gap-4 border-b border-slate-100 pb-4">
                    <span className="font-mono text-sm font-bold text-[#1d4ed8]">0{i + 1}</span>
                    <span className="text-lg text-slate-800 font-medium">{e}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow">Collaboration process</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl leading-[1.05] font-bold text-[#050e26]">How it works.</h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {steps.map(([n, t, d], i) => {
                let stepCardClass = "";
                let stepNumClass = "";
                let stepTitleClass = "";
                let stepDescClass = "";

                if (i % 2 === 0) {
                  stepCardClass = "card-white border-slate-200/60 shadow-sm";
                  stepNumClass = "text-[#1d4ed8]";
                  stepTitleClass = "text-[#050e26] font-bold";
                  stepDescClass = "text-slate-600";
                } else {
                  stepCardClass = "card-royalblue border-0 shadow-sm";
                  stepNumClass = "text-[#e5b842]";
                  stepTitleClass = "text-white font-bold";
                  stepDescClass = "text-[#9db2e6]";
                }

                return (
                  <Reveal key={n} delay={i * 0.05}>
                    <div className={`flex gap-6 rounded-2xl p-6 transition-all duration-300 ${stepCardClass}`}>
                      <span className={`font-display text-4xl font-bold shrink-0 ${stepNumClass}`}>{n}</span>
                      <div>
                        <h3 className={`font-display text-xl ${stepTitleClass}`}>{t}</h3>
                        <p className={`mt-1 text-sm leading-relaxed ${stepDescClass}`}>{d}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial py-24 md:py-32">
        <CreatorApplicationForm />
      </section>
    </>
  );
}
