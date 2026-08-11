import type { Metadata } from "next";
import { ArrowUpRight, Facebook, Instagram, Linkedin, MapPin, Music2, Mail, Phone, Sparkles } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { ContactForm } from "@/components/site/ContactForm";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book a consultation with The Comridge SAP — Islamabad, Pakistan. Let's build something great.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact — The Comridge", url: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#0a0a0c] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-40 bg-[#0a0a0c]">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[600px] rounded-full bg-[#b7ff33]/5 blur-[140px]" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <Reveal>
            <span className="sap-badge inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#b7ff33]" />
              Get in Touch
            </span>
          </Reveal>
          <HeadingReveal
            lines={["Let's build something", "great together."]}
            highlightWords={["together."]}
            className="mt-6 max-w-5xl text-5xl md:text-7xl lg:text-8xl leading-[1.02] font-bold text-white"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300 leading-relaxed">
              Book a consultation, request a proposal, or just say hello. We reply within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Form & Office Info */}
      <section className="bg-[#0a0a0c] border-t border-[#252532] py-16 md:py-24 relative">
        <div className="container-editorial">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16 items-start">
            <Reveal>
              <div className="space-y-8">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Head Office</span>
                  <div className="mt-3 flex items-start gap-3">
                    <MapPin size={18} className="mt-1 shrink-0 text-[#b7ff33]" />
                    <p className="text-lg text-white font-medium">Islamabad, Pakistan</p>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Direct Email</span>
                  <a href="mailto:info@thecomridge.com" className="mt-3 flex items-start gap-3 transition text-slate-300 hover:text-[#b7ff33]">
                    <Mail size={18} className="mt-1 shrink-0 text-[#b7ff33]" />
                    <span className="text-lg font-medium">info@thecomridge.com</span>
                  </a>
                </div>

                <div>
                  <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Phone Support</span>
                  <div className="mt-3 space-y-2">
                    <a href="tel:+923312125602" className="flex items-start gap-3 transition text-slate-300 hover:text-[#b7ff33]">
                      <Phone size={18} className="mt-1 shrink-0 text-[#b7ff33]" />
                      <span className="text-lg font-medium">+92 331 2125602</span>
                    </a>
                    <a href="tel:+923008905720" className="flex items-start gap-3 transition text-slate-300 hover:text-[#b7ff33]">
                      <Phone size={18} className="mt-1 shrink-0 text-[#b7ff33]" />
                      <span className="text-lg font-medium">+92 300 8905720</span>
                    </a>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-xs font-semibold text-[#b7ff33] uppercase tracking-widest">Social Channels</span>
                  <div className="mt-4 flex gap-2.5">
                    {[Instagram, Facebook, Music2, Linkedin].map((Icon, i) => (
                      <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-[#252532] bg-[#141419] text-slate-300 transition hover:border-[#b7ff33] hover:bg-[#b7ff33] hover:text-[#0a0a0c]">
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map Frame */}
                <div className="overflow-hidden rounded-2xl border border-[#252532] shadow-xl">
                  <iframe
                    title="Islamabad map"
                    src="https://www.google.com/maps?q=Islamabad,%20Pakistan&output=embed"
                    className="h-60 w-full grayscale invert opacity-70 hover:opacity-100 transition-all duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
