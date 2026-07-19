import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Music2, ArrowUpRight } from "lucide-react";
import tcLogo from "@/tc logo.jpeg";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#FBCFE8] bg-[#FDF2F8]">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#EC4899]/5 blur-[120px]" />
      <div className="container-editorial relative py-24">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 rounded-full overflow-hidden border border-[#FBCFE8] flex items-center justify-center bg-[#F1EEF5]">
                <Image
                  src={tcLogo}
                  alt="Comridge Logo"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <span className="font-display text-2xl font-bold text-[#831843]">Comridge</span>
            </div>
            <p className="mt-6 max-w-sm text-[#831843]/70 text-sm">
              Building brands. Driving sales. Creating growth — from visibility to revenue.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { Icon: Instagram, label: "Instagram", href: "#" },
                { Icon: Facebook, label: "Facebook", href: "#" },
                { Icon: Music2, label: "TikTok", href: "#" },
                { Icon: Linkedin, label: "LinkedIn", href: "#" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={`Follow Comridge on ${s.label}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#FBCFE8] hover:bg-[#EC4899] hover:text-white hover:border-transparent transition-colors text-[#831843]"
                >
                  <s.Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4 text-[#831843]/50 font-bold uppercase tracking-wider text-xs">Company</p>
            <ul className="space-y-3 text-sm text-[#831843]/80">
              <li><Link href="/about" className="hover:text-[#EC4899] transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-[#EC4899] transition-colors">Services</Link></li>
              <li><Link href="/process" className="hover:text-[#EC4899] transition-colors">Process</Link></li>
              <li><Link href="/creator-program" className="hover:text-[#EC4899] transition-colors">Creator program</Link></li>
              <li><Link href="/faq" className="hover:text-[#EC4899] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4 text-[#831843]/50 font-bold uppercase tracking-wider text-xs">Contact</p>
            <ul className="space-y-3 text-sm text-[#831843]/70">
              <li>Islamabad, Pakistan</li>
              <li><a href="mailto:info@thecomridge.com" className="hover:text-[#EC4899] transition-colors">info@thecomridge.com</a></li>
              <li><a href="tel:+923312125602" className="hover:text-[#EC4899] transition-colors">+92 331 2125602</a></li>
              <li><a href="tel:+923008905720" className="hover:text-[#EC4899] transition-colors">+92 300 8905720</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0891B2] text-white font-semibold text-sm px-6 py-3 hover:bg-[#0e7490] transition shadow-[0_4px_20px_rgba(8,145,178,0.2)]"
            >
              Start a project
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-[#FBCFE8] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[#831843]/50">
            © {new Date().getFullYear()} The Comridge Private Limited. All rights reserved.
          </p>
          <p className="eyebrow text-[#831843]/50 text-xs font-semibold tracking-wide uppercase">From visibility to revenue</p>
        </div>
      </div>
    </footer>
  );
}
