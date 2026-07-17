import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Linkedin, Music2, ArrowUpRight } from "lucide-react";
import tcLogo from "@/tc logo.jpeg";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-ember/10 blur-[120px]" />
      <div className="container-editorial relative py-24">
        <div className="grid gap-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 rounded-full overflow-hidden border border-white/10 flex items-center justify-center bg-white/5">
                <Image
                  src={tcLogo}
                  alt="Comridge Logo"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <span className="font-display text-2xl text-white">Comridge</span>
            </div>
            <p className="mt-6 max-w-sm text-muted-foreground">
              Building brands. Driving sales. Creating growth — from visibility to revenue.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Music2, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-ember hover:text-primary-foreground hover:border-transparent transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">Company</p>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-ember-glow">About</Link></li>
              <li><Link href="/services" className="hover:text-ember-glow">Services</Link></li>
              <li><Link href="/process" className="hover:text-ember-glow">Process</Link></li>
              <li><Link href="/creator-program" className="hover:text-ember-glow">Creator program</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Islamabad, Pakistan</li>
              <li><a href="mailto:info@thecomridge.com" className="hover:text-foreground">info@thecomridge.com</a></li>
              <li><a href="tel:+923312125602" className="hover:text-foreground">+92 331 2125602</a></li>
              <li><a href="tel:+923008905720" className="hover:text-foreground">+92 300 8905720</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#e5b842] text-black font-semibold text-sm px-6 py-3 hover:bg-[#d4a32c] transition shadow-[0_4px_20px_rgba(229,184,66,0.2)]"
            >
              Start a project
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} The Comridge Private Limited. All rights reserved.
          </p>
          <p className="eyebrow">From visibility to revenue</p>
        </div>
      </div>
    </footer>
  );
}
