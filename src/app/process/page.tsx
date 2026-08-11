import type { Metadata } from "next";

import { CTASection } from "@/components/site/CTASection";
import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Sparkles, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Process & Engagement Model",
  description: "A structured six-stage engagement model powered by SAP that takes brands from assessment to sustainable scale.",
  alternates: { canonical: "/process" },
  openGraph: { title: "Process — The Comridge Growth Framework", url: "/process" },
};

const stages = [
  { n: "01", t: "Brand Assessment", d: "We start with the honest picture — market position, brand strengths, customer perception, digital presence and the exact bottlenecks holding growth back.", bullets: ["Market position audit", "Customer perception mapping", "Digital presence review", "Bottleneck identification"] },
  { n: "02", t: "Market Opportunity Analysis", d: "We size the field. Target audience profiles, competitor gaps, consumer trends and where the real revenue lives.", bullets: ["Target audience profiling", "Competitor gap analysis", "Trend and demand mapping", "Revenue potential sizing"] },
  { n: "03", t: "Growth Strategy Development", d: "A customized roadmap covering branding, marketing, content, sales and customer acquisition — with owners and dates.", bullets: ["Branding and positioning", "Content and marketing plan", "Sales and acquisition strategy", "Milestones and KPIs"] },
  { n: "04", t: "Content & Marketing Execution", d: "Production, publishing, campaigns and community — the daily work that turns strategy into visible traction.", bullets: ["Content production", "Campaign management", "Social growth", "Ads deployment"] },
  { n: "05", t: "Sales & Checkout Optimization", d: "We tune the funnel where money is actually made — conversion, order handling and customer retention.", bullets: ["Lead conversion", "Customer journey improvement", "Order management", "Retention systems"] },
  { n: "06", t: "Performance Reporting", d: "Monthly reports that read like a business review, not a screenshot dump — with recommendations for the next 30 days.", bullets: ["Revenue impact tracking", "Customer growth analytics", "Campaign performance", "Strategic recommendations"] },
];

export default function ProcessPage() {
  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 bg-[#0a0a0c]">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#b7ff33]/5 blur-[140px]" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: "Process" }]} />
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              The SAP Growth Framework
            </span>
          </Reveal>
          <HeadingReveal
            lines={["Six stages.", "One outcome."]}
            highlightWords={["outcome."]}
            className="mt-6 max-w-5xl text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-bold text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-slate-300 leading-relaxed">
              A structured engagement model that takes emerging brands from initial assessment to sustainable, compounding scale.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline & Stages */}
      <section className="container-editorial py-16 md:py-28 relative">
        <div className="relative">
          <div className="pointer-events-none absolute left-8 top-0 bottom-0 hidden w-0.5 bg-gradient-to-b from-[#b7ff33] via-[#00d8f6] to-transparent md:block opacity-40" />
          <div className="space-y-8 md:space-y-12">
            {stages.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.04}>
                <div className="relative grid gap-8 md:grid-cols-[8rem_1fr] md:gap-12 items-start">
                  <div className="relative">
                    <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full border border-[#b7ff33]/40 bg-[#141419] font-display text-2xl font-bold text-[#b7ff33] shadow-[0_0_20px_rgba(183,255,51,0.2)]">
                      {s.n}
                    </span>
                  </div>
                  <div className="sap-card p-8 md:p-12 border border-[#252532] group">
                    <span className="text-xs font-mono text-[#b7ff33] uppercase tracking-widest font-semibold">Stage {s.n}</span>
                    <h2 className="mt-2 font-display text-3xl md:text-5xl leading-[1.08] font-bold text-white group-hover:text-[#b7ff33] transition-colors">
                      {s.t}
                    </h2>
                    <p className="mt-4 max-w-xl text-base text-slate-300 leading-relaxed">{s.d}</p>
                    <ul className="mt-8 grid gap-3 md:grid-cols-2 pt-6 border-t border-[#252532]">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                          <Check className="w-4 h-4 text-[#b7ff33] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to move through Stage 01?"
        subtitle="A brand assessment is the fastest way to see what's working — and what's leaking in your growth funnel."
        primary={{ label: "Get Started Now", to: "/contact" }}
        secondary={{ label: "Explore Capabilities", to: "/services" }}
      />
    </div>
  );
}