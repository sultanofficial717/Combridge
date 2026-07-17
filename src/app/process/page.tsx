import type { Metadata } from "next";

import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";

export const metadata: Metadata = {
  title: "Process",
  description: "A structured six-stage engagement model that takes brands from assessment to sustainable scale.",
  alternates: { canonical: "/process" },
  openGraph: { title: "Process — The Comridge Growth Framework", url: "/process" },
};

const stages = [
  { n: "01", t: "Brand Assessment", d: "We start with the honest picture — market position, brand strengths, customer perception, digital presence and the exact bottlenecks holding growth back.", bullets: ["Market position audit", "Customer perception mapping", "Digital presence review", "Bottleneck identification"] },
  { n: "02", t: "Market Opportunity Analysis", d: "We size the field. Target audience profiles, competitor gaps, consumer trends and where the real revenue lives.", bullets: ["Target audience profiling", "Competitor gap analysis", "Trend and demand mapping", "Revenue potential sizing"] },
  { n: "03", t: "Growth Strategy Development", d: "A customized roadmap covering branding, marketing, content, sales and customer acquisition — with owners and dates.", bullets: ["Branding and positioning", "Content and marketing plan", "Sales and acquisition strategy", "Milestones and KPIs"] },
  { n: "04", t: "Content & Marketing Execution", d: "Production, publishing, campaigns and community — the daily work that turns strategy into visible traction.", bullets: ["Content production", "Campaign management", "Social growth", "Ads deployment"] },
  { n: "05", t: "Sales Optimization", d: "We tune the funnel where money is actually made — conversion, order handling and customer retention.", bullets: ["Lead conversion", "Customer journey improvement", "Order management", "Retention systems"] },
  { n: "06", t: "Performance Reporting", d: "Monthly reports that read like a business review, not a screenshot dump — with recommendations for the next 30 days.", bullets: ["Revenue impact tracking", "Customer growth analytics", "Campaign performance", "Strategic recommendations"] },
];

export default function ProcessPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-40">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-ember/20 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow">The Comridge Growth Framework</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-5xl text-balance text-6xl md:text-8xl leading-[0.98]">
              Six stages. One <em className="italic-serif text-ember-glow">outcome.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
              A structured engagement model that takes brands from first assessment to
              sustainable, compounding scale.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-editorial py-20 md:py-28">
        <div className="relative">
          <div className="pointer-events-none absolute left-8 top-0 bottom-0 hidden w-0.5 bg-gradient-to-b from-[#2563eb] via-[#e5b842] to-[#2563eb]/20 md:block opacity-40" />
          <div className="space-y-8 md:space-y-16">
            {stages.map((s, i) => {
              let cardClass = "";
              let numClass = "";
              let titleClass = "";
              let descClass = "";
              let bulletClass = "";
              let bulletBulletClass = "";

              if (i % 3 === 0) {
                cardClass = "card-white border-0 shadow-lg";
                numClass = "bg-white text-[#1d4ed8] border-slate-200 shadow-sm";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-slate-600";
                bulletClass = "text-slate-700";
                bulletBulletClass = "bg-[#1d4ed8]";
              } else if (i % 3 === 1) {
                cardClass = "card-royalblue border-0";
                numClass = "bg-[#0b1a40] text-[#e5b842] border-[#2563eb]/20 shadow-md";
                titleClass = "text-white font-bold";
                descClass = "text-[#9db2e6]";
                bulletClass = "text-[#9db2e6]";
                bulletBulletClass = "bg-[#e5b842]";
              } else {
                cardClass = "card-gold border-0";
                numClass = "bg-[#f59e0b] text-[#050e26] border-white/20 shadow-md";
                titleClass = "text-[#050e26] font-bold";
                descClass = "text-[#0c1633]/90";
                bulletClass = "text-[#0c1633]";
                bulletBulletClass = "bg-[#050e26]";
              }

              return (
                <Reveal key={s.n} delay={i * 0.04}>
                  <div className="relative grid gap-8 md:grid-cols-[10rem_1fr] md:gap-16">
                    <div className="relative">
                      <span className={`relative z-10 grid h-16 w-16 place-items-center rounded-full border font-display text-2xl font-bold transition-all duration-300 ${numClass}`}>
                        {s.n}
                      </span>
                    </div>
                    <div className={`rounded-3xl p-8 md:p-12 transition-all duration-300 ${cardClass}`}>
                      <h2 className={`font-display text-4xl md:text-5xl leading-[1.05] ${titleClass}`}>{s.t}</h2>
                      <p className={`mt-6 max-w-xl text-lg leading-relaxed ${descClass}`}>{s.d}</p>
                      <ul className="mt-8 grid gap-3 md:grid-cols-2">
                        {s.bullets.map((b) => (
                          <li key={b} className={`flex items-center gap-3 text-sm font-medium ${bulletClass}`}>
                            <span className={`h-2 w-2 rounded-full shrink-0 ${bulletBulletClass}`} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to move through stage one?"
        subtitle="A brand assessment is the fastest way to see what's working — and what's leaking."
        primary={{ label: "Get started", to: "/contact" }}
        secondary={{ label: "See services", to: "/services" }}
      />
    </>
  );
}