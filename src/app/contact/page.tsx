import type { Metadata } from "next";
import { ArrowUpRight, Facebook, Instagram, Linkedin, MapPin, Music2, Mail, Phone } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { HeadingReveal } from "@/components/site/HeadingReveal";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with The Comridge — Islamabad, Pakistan. Let's build something great.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact — The Comridge", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-40 bg-gradient-to-b from-[#FDF2F8] to-white">
        <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[600px] rounded-full bg-[#EC4899]/10 blur-[130px]" />
        <div className="container-editorial relative">
          <Reveal>
            <p className="eyebrow text-[#EC4899]">Contact</p>
          </Reveal>
          <HeadingReveal
            lines={["Let's build something", "great."]}
            highlightWords={["great."]}
            className="mt-6 max-w-5xl text-6xl md:text-8xl leading-[0.98]"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg text-[#831843]/80">
              Book a consultation, request a quote or just say hello. We reply within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white border-t border-[#FBCFE8]/40 py-20 md:py-28 relative">
        <div className="container-editorial">
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16 items-start">
            <Reveal>
              <div className="space-y-8">
                <div>
                  <p className="eyebrow text-[#EC4899]/70">Head office</p>
                  <div className="mt-4 flex items-start gap-3">
                    <MapPin size={18} className="mt-1 shrink-0 text-[#EC4899]" />
                    <p className="text-lg text-[#831843]/90 font-medium">Islamabad, Pakistan</p>
                  </div>
                </div>
                <div>
                  <p className="eyebrow text-[#EC4899]/70">Email</p>
                  <a href="mailto:info@thecomridge.com" className="mt-4 flex items-start gap-3 transition text-[#831843]/80 hover:text-[#EC4899]">
                    <Mail size={18} className="mt-1 shrink-0 text-[#EC4899]" />
                    <span className="text-lg font-medium">info@thecomridge.com</span>
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-[#EC4899]/70">Phone</p>
                  <div className="mt-4 space-y-2">
                    <a href="tel:+923312125602" className="flex items-start gap-3 transition text-[#831843]/80 hover:text-[#EC4899]">
                      <Phone size={18} className="mt-1 shrink-0 text-[#EC4899]" />
                      <span className="text-lg font-medium">+92 331 2125602</span>
                    </a>
                    <a href="tel:+923008905720" className="flex items-start gap-3 transition text-[#831843]/80 hover:text-[#EC4899]">
                      <Phone size={18} className="mt-1 shrink-0 text-[#EC4899]" />
                      <span className="text-lg font-medium">+92 300 8905720</span>
                    </a>
                  </div>
                </div>
                <div>
                  <p className="eyebrow text-[#EC4899]/70">Social</p>
                  <div className="mt-4 flex gap-2">
                    {[Instagram, Facebook, Music2, Linkedin].map((Icon, i) => (
                      <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full border border-[#FBCFE8] text-[#831843] transition hover:border-transparent hover:bg-[#EC4899] hover:text-white">
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[2rem] border border-[#FBCFE8]/40 shadow-sm">
                  <iframe
                    title="Islamabad map"
                    src="https://www.google.com/maps?q=Islamabad,%20Pakistan&output=embed"
                    className="h-64 w-full grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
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
    </>
  );
}
