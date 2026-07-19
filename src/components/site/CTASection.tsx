import Link from "next/link";
import { Reveal } from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export function CTASection({
  eyebrow = "Ready when you are",
  title = "Let's build something great.",
  subtitle = "Partner with The Comridge and turn your digital presence into measurable business growth.",
  primary = { label: "Book a consultation", to: "/contact" as const },
  secondary,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primary?: { label: string; to: "/contact" | "/services" | "/creator-program" };
  secondary?: { label: string; to: "/services" | "/creator-program" | "/process" };
}) {
  return (
    <section className="relative overflow-hidden py-28 md:py-40 bg-[#FDF2F8]/40">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EC4899]/10 blur-[140px]" />
      </div>
      <div className="container-editorial relative text-center">
        <Reveal>
          <p className="eyebrow text-[#EC4899]">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-4xl text-balance text-5xl md:text-7xl lg:text-8xl leading-[1.02] text-[#831843] font-bold">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-[#831843]/80">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link
              href={primary.to}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0891B2] px-7 py-4 text-sm font-semibold text-white hover:bg-[#0e7490] transition shadow-[0_4px_20px_rgba(8,145,178,0.2)]"
            >
              {primary.label}
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            {secondary && (
              <Link
                href={secondary.to}
                className="inline-flex items-center gap-2 rounded-full border border-[#FBCFE8] px-7 py-4 text-sm font-semibold text-[#831843] hover:bg-[#FDF2F8]/60 hover:text-[#EC4899] transition"
              >
                {secondary.label} →
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
