import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowUpRight,
  ShoppingBag,
  Megaphone,
  Sparkles,
  BarChart3,
  Users,
  Calendar,
  LineChart,
  Target,
  Check,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import teamImg from "@/assets/team.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Marquee } from "@/components/site/Marquee";
import { CTASection } from "@/components/site/CTASection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Comridge — From Visibility to Revenue" },
      {
        name: "description",
        content:
          "Growth, distribution and digital commerce partner for emerging brands. Building brands. Driving sales. Creating growth.",
      },
      { property: "og:title", content: "The Comridge — From Visibility to Revenue" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const services = [
  { icon: ShoppingBag, title: "Social Commerce", copy: "Sell natively across Instagram, TikTok, WhatsApp, Daraz, Amazon, Shopify and more." },
  { icon: Megaphone, title: "Paid Media & Ads", copy: "Meta and TikTok campaigns engineered for acquisition, retargeting and scale." },
  { icon: Sparkles, title: "Content Studio", copy: "Reels, product films, graphics and storytelling that stop the scroll." },
  { icon: Users, title: "Influencer Marketing", copy: "Curated creator collabs, execution and performance tracking end-to-end." },
  { icon: BarChart3, title: "Growth Strategy", copy: "Roadmaps, market research and go-to-market plans built for revenue." },
  { icon: Calendar, title: "Events & Activations", copy: "Launches, exhibitions and corporate marketing with on-ground execution." },
];

const process = [
  { n: "01", t: "Brand Assessment", d: "Audit market position, digital presence and growth bottlenecks." },
  { n: "02", t: "Opportunity Analysis", d: "Audience profiling, competitor gaps and revenue potential mapping." },
  { n: "03", t: "Strategy Development", d: "A custom roadmap across branding, marketing, content and sales." },
  { n: "04", t: "Execution", d: "Content production, campaign management, community and ads." },
  { n: "05", t: "Sales Optimization", d: "Conversion, order handling and customer retention systems." },
  { n: "06", t: "Reporting", d: "Monthly reports on revenue, customers and what to do next." },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[100svh] overflow-hidden">
        <motion.div style={{ y, opacity }} className="pointer-events-none absolute inset-0">
          <img
            src={heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            width={1600}
            height={1200}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute right-[-10%] top-1/3 h-[500px] w-[500px] rounded-full bg-ember/30 blur-[120px]" />
        </motion.div>

        <div className="container-editorial relative flex min-h-[100svh] flex-col justify-between pb-16 pt-32 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <div className="flex items-center gap-3">
              <span className="relative inline-block h-2 w-2 rounded-full bg-ember">
                <span className="absolute inset-0 rounded-full bg-ember animate-ping opacity-60" />
              </span>
              <p className="eyebrow">The Comridge · Islamabad, PK</p>
            </div>

            <h1 className="mt-8 text-balance text-[clamp(3rem,9vw,10rem)] leading-[0.95]">
              From <em className="text-ember-glow not-italic italic-serif">visibility</em>
              <br />
              to <span className="text-ember">revenue.</span>
            </h1>

            <p className="mt-10 max-w-xl text-lg text-muted-foreground md:text-xl">
              We're a growth, distribution and digital commerce partner for emerging brands.
              We turn products into brands, and audiences into customers.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ember px-7 py-4 text-sm font-medium text-primary-foreground hover:bg-ember-glow transition"
              >
                Book a consultation
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm hover:bg-muted transition"
              >
                Explore services →
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-20 grid grid-cols-2 gap-8 border-t border-border pt-8 md:grid-cols-4"
          >
            {[
              ["9.9%", "Apparel CAGR, PK"],
              ["6", "Stage growth framework"],
              ["10+", "Sales channels managed"],
              ["100%", "Performance reporting"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-4xl md:text-5xl">{n}</div>
                <p className="mt-2 text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Marquee items={["Social Commerce", "Brand Growth", "Content Studio", "Paid Media", "Sales Systems", "Market Research"]} />

      {/* PROBLEM */}
      <section className="container-editorial py-28 md:py-40">
        <div className="grid gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <h2 className="mt-6 text-balance text-5xl md:text-6xl leading-[1.05]">
              Great products <em className="italic-serif">go unseen</em> every day.
            </h2>
          </Reveal>
          <div className="space-y-8">
            {[
              "You've built a product worth buying — but visibility and positioning haven't caught up.",
              "Content, ads and social channels feel scattered instead of stacking toward sales.",
              "Building an in-house marketing team is expensive, slow and hard to hold accountable.",
            ].map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="flex gap-6 border-t border-border pt-8">
                  <span className="font-mono text-sm text-ember">0{i + 1}</span>
                  <p className="text-xl leading-relaxed text-muted-foreground md:text-2xl">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="relative overflow-hidden bg-card py-28 md:py-40">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-ember/10 blur-[100px]" />
        <div className="container-editorial relative">
          <div className="grid gap-16 md:grid-cols-2 md:gap-24">
            <div>
              <Reveal>
                <p className="eyebrow">The solution</p>
                <h2 className="mt-6 text-balance text-5xl md:text-6xl leading-[1.05]">
                  A growth partner, <em className="italic-serif">not a vendor.</em>
                </h2>
                <p className="mt-8 max-w-md text-lg text-muted-foreground">
                  We combine strategy, digital marketing, sales enablement and performance
                  partnerships — so our success is tied directly to yours.
                </p>
                <div className="mt-10">
                  <Link
                    to="/process"
                    className="group inline-flex items-center gap-2 text-sm font-medium hover:text-ember-glow transition"
                  >
                    See how we work
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-4">
              {[
                ["Revenue Growth", "Every strategy tied to real business outcomes — not vanity metrics."],
                ["Conversion Optimization", "We fix the leaks between attention and purchase."],
                ["Market Penetration", "New channels, new geographies, new audiences — deliberately."],
                ["Long-Term Scalability", "Systems that keep compounding after we've handed them off."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.06}>
                  <div className="group rounded-2xl border border-border p-6 transition hover:border-ember hover:bg-background/50">
                    <div className="flex items-start gap-4">
                      <Check size={18} className="mt-1 text-ember shrink-0" />
                      <div>
                        <h3 className="font-display text-2xl">{t}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-editorial py-28 md:py-40">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h2 className="mt-6 max-w-3xl text-balance text-5xl md:text-7xl leading-[1.02]">
              An integrated stack, from <em className="italic-serif">strategy</em> to <em className="italic-serif">sale</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm hover:bg-muted transition"
            >
              All services <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <div className="group h-full bg-background p-8 md:p-10 transition hover:bg-card">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ember/10 text-ember transition group-hover:bg-ember group-hover:text-primary-foreground">
                    <s.icon size={20} />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-3xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden border-y border-border bg-card py-28 md:py-40">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <Reveal>
              <p className="eyebrow">The Comridge growth framework</p>
              <h2 className="mt-6 text-balance text-5xl md:text-6xl leading-[1.05]">
                Six stages, one <em className="italic-serif">outcome</em>: sustainable scale.
              </h2>
            </Reveal>
          </div>

          <div className="mt-20 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.05}>
                <div className="relative h-full bg-card p-8 md:p-10">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-6xl text-ember">{p.n}</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{p.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="container-editorial py-28 md:py-40">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Why Comridge</p>
              <h2 className="mt-6 text-balance text-5xl md:text-7xl leading-[1.02]">
                Growth is measured in <em className="italic-serif text-ember-glow">customers</em>, not followers.
              </h2>
              <p className="mt-8 max-w-lg text-lg text-muted-foreground">
                Unlike traditional agencies obsessed with vanity metrics, we're accountable to
                the numbers on your bank statement.
              </p>
            </Reveal>
          </div>

          <div className="space-y-4">
            {[
              [Target, "Performance-driven", "Every initiative measurable and revenue-linked."],
              [LineChart, "Transparent reporting", "Clear, honest monthly reports with actions."],
              [Users, "Dedicated team", "Direct communication, no account layers."],
              [Sparkles, "Startup-friendly", "Professional growth without in-house cost."],
            ].map(([Icon, t, d], i) => (
              <Reveal key={t as string} delay={i * 0.06}>
                <div className="flex items-start gap-5 border-b border-border pb-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border">
                    {/* @ts-expect-error dynamic icon */}
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl">{t as string}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d as string}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="relative overflow-hidden border-t border-border">
        <img
          src={teamImg}
          alt="The Comridge team at work"
          loading="lazy"
          width={1400}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        <div className="container-editorial relative py-28 md:py-40">
          <div className="max-w-3xl">
            <Reveal>
              <p className="eyebrow">Industry insights</p>
              <h2 className="mt-6 text-balance text-5xl md:text-6xl leading-[1.05]">
                Where the <em className="italic-serif">market</em> is going.
              </h2>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["9.9%", "Apparel CAGR", "Pakistan's apparel market keeps compounding — fashion brands have real runway."],
              ["Social", "= Sales channel", "Consumers now discover and buy inside Instagram, TikTok and WhatsApp."],
              ["Mobile", "First, always", "The majority of shopping happens on phones. Mobile UX wins the sale."],
              ["Impulse", "Wins conversion", "Short-form content and social proof drive faster, larger baskets."],
            ].map(([n, s, d], i) => (
              <Reveal key={s} delay={i * 0.06}>
                <div className="border-t border-border pt-6">
                  <div className="font-display text-5xl">{n}</div>
                  <p className="mt-2 eyebrow">{s}</p>
                  <p className="mt-4 text-sm text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="container-editorial py-28 md:py-40">
        <Reveal>
          <p className="eyebrow text-center">The Comridge belief</p>
        </Reveal>
        <Reveal delay={0.05}>
          <blockquote className="mx-auto mt-10 max-w-5xl text-balance text-center font-display text-3xl leading-[1.15] md:text-5xl lg:text-6xl">
            <span className="text-ember">"</span>
            Many great products fail not because they lack quality, but because they lack{" "}
            <em className="italic-serif">visibility, positioning</em> and effective sales systems.
            We help you focus on making things — while we help you sell them.
            <span className="text-ember">"</span>
          </blockquote>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 text-center eyebrow">— The Comridge Team</p>
        </Reveal>
      </section>

      <CTASection secondary={{ label: "See our services", to: "/services" }} />
    </>
  );
}
