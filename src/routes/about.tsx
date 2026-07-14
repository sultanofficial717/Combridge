import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { CTASection } from "@/components/site/CTASection";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Comridge" },
      { name: "description", content: "The Comridge is a modern growth, distribution and digital commerce company built to help emerging brands scale sustainably." },
      { property: "og:title", content: "About — The Comridge" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const values = [
  ["Growth First", "Every strategy must contribute toward measurable business growth."],
  ["Transparency", "Clear communication, honest reporting, complete visibility."],
  ["Innovation", "We adapt, test and improve as fast as markets do."],
  ["Accountability", "We own performance, execution and results."],
  ["Partnership Mindset", "We grow alongside clients, not just for them."],
  ["Performance-Driven", "Every initiative built around revenue-linked outcomes."],
];

function AboutPage() {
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
            <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-border">
              <img src={teamImg} alt="The Comridge team" loading="lazy" width={1400} height={1000} className="h-full w-full object-cover" />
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

      <section className="border-y border-border bg-card py-28 md:py-40">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow">Core values</p>
            <h2 className="mt-6 max-w-3xl text-5xl md:text-6xl leading-[1.05]">
              How we <em className="italic-serif">show up.</em>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.04}>
                <div className="h-full bg-card p-8 md:p-10">
                  <span className="font-mono text-xs text-ember">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-2xl">{t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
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
