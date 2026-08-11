"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Music2, ArrowUpRight } from "lucide-react";
import tcLogo from "@/tc logo.jpeg";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#252532] bg-[#0a0a0c] text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#b7ff33]/5 blur-[140px]" />
      
      <div className="container-editorial relative z-10 py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 rounded-full overflow-hidden border border-[#b7ff33]/40 flex items-center justify-center bg-[#141419]">
                <Image src={tcLogo} alt="Comridge Logo" fill sizes="32px" className="object-cover" />
              </div>
              <span className="font-display text-2xl font-bold text-white">
                Comridge <span className="text-[#b7ff33] text-xs font-mono">SAP</span>
              </span>
            </div>
            <p className="max-w-sm text-slate-400 text-sm leading-relaxed">
              Building digital commerce brands. Driving sales. Creating compounding growth — from visibility to revenue.
            </p>
            <div className="flex gap-2.5 pt-2">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://instagram.com/comridge" },
                { Icon: Facebook, label: "Facebook", href: "https://facebook.com/comridge" },
                { Icon: Music2, label: "TikTok", href: "https://tiktok.com/@comridge" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/comridge" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Comridge on ${s.label}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-[#252532] bg-[#141419] hover:bg-[#b7ff33] hover:text-[#0a0a0c] hover:border-[#b7ff33] transition-all text-slate-300"
                >
                  <s.Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-mono text-xs text-[#b7ff33] font-semibold uppercase tracking-wider mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-[#b7ff33] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#b7ff33] transition-colors">Capabilities</Link></li>
              <li><Link href="/process" className="hover:text-[#b7ff33] transition-colors">Process</Link></li>
              <li><Link href="/creator-program" className="hover:text-[#b7ff33] transition-colors">Creator Program</Link></li>
              <li><Link href="/faq" className="hover:text-[#b7ff33] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <p className="font-mono text-xs text-[#b7ff33] font-semibold uppercase tracking-wider mb-4">Direct Contact</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Islamabad, Pakistan</li>
              <li><a href="mailto:info@thecomridge.com" className="hover:text-[#b7ff33] transition-colors">info@thecomridge.com</a></li>
              <li><a href="tel:+923312125602" className="hover:text-[#b7ff33] transition-colors">+92 331 2125602</a></li>
              <li><a href="tel:+923008905720" className="hover:text-[#b7ff33] transition-colors">+92 300 8905720</a></li>
            </ul>
          </div>

          {/* System Status & CTA */}
          <div className="flex flex-col items-start md:items-end justify-between space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141419] border border-[#252532] text-xs font-mono text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#b7ff33] animate-pulse" />
              All Systems Operational
            </div>
            <Link
              href="/contact"
              className="sap-btn-lime text-xs px-6 py-3 font-bold flex items-center gap-1.5"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-[#252532] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} The Comridge Private Limited. Powered by SAP Template System.
          </p>
          <p className="font-mono text-xs text-slate-400 font-semibold tracking-wider uppercase">
            From Visibility to Revenue
          </p>
        </div>
      </div>
    </footer>
  );
}
