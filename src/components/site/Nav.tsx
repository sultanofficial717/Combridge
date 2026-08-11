"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTransitionContext } from "./PageTransitionProvider";
import tcLogo from "@/tc logo.jpeg";
import { ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Capabilities" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/creator-program", label: "Creators" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Nav() {
  const pathname = usePathname();
  const { triggerTransition } = useTransitionContext();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Keyboard Escape Key Handler for Accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    triggerTransition(href);
    setOpen(false);
  };

  return (
    <>
      <header className="site-header fixed top-0 w-full z-40 left-0 right-0 transition-all duration-500 ease-out translate-y-0">
        <div className="container mx-auto px-4 transition-all duration-300 text-center pt-4 md:pt-6">
          <div className="header-inner-wrappers bg-[#141419]/90 border border-[#252532] text-white inline-flex items-center justify-between w-full lg:w-auto lg:justify-center rounded-full p-2 md:p-2.5 md:pl-6 relative z-30 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            {/* Desktop Logo & Brand */}
            <div className="hidden lg:flex items-center justify-center gap-8">
              <div className="header-logo">
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, "/")}
                  className="flex items-center gap-2.5 group"
                  aria-label="Home"
                >
                  <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[#b7ff33]/40 flex items-center justify-center bg-[#0a0a0c] transition-transform group-hover:scale-105 shadow-[0_0_15px_rgba(183,255,51,0.3)]">
                    <Image
                      src={tcLogo}
                      alt="Comridge Logo"
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-display font-bold text-white text-lg tracking-tight group-hover:text-[#b7ff33] transition-colors">
                    Comridge <span className="text-[#b7ff33] text-xs font-mono font-normal uppercase tracking-wider ml-1 px-2 py-0.5 rounded-full bg-[#b7ff33]/10 border border-[#b7ff33]/20">SAP</span>
                  </span>
                </a>
              </div>

              {/* Desktop Menu Links */}
              <div className="header-menu">
                <nav className="component primary-navigation flex" role="navigation" aria-label="Main Menu">
                  <ul className="main-navigation flex gap-1">
                    {links.map((l) => (
                      <li key={l.to} className="nav-item">
                        <a
                          href={l.to}
                          onClick={(e) => handleNavClick(e, l.to)}
                          className={`inline-block px-4 py-2 text-sm font-medium transition-all rounded-full ${
                            pathname === l.to
                              ? "text-[#b7ff33] bg-[#b7ff33]/10 border border-[#b7ff33]/25 font-semibold"
                              : "text-slate-300 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Desktop Button */}
              <div className="header-button">
                <a
                  href="/contact"
                  onClick={(e) => handleNavClick(e, "/contact")}
                  className="sap-btn-lime text-xs px-5 py-2.5 rounded-full transition-all flex items-center gap-1.5 font-bold"
                  aria-label="Get Started"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Mobile Header Version */}
            <div className="lg:hidden flex items-center justify-between w-full px-2">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="mobile-menu-toggle p-3 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                  {open ? (
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  ) : (
                    <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  )}
                </svg>
              </button>

              <div className="header-logo">
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, "/")}
                  className="flex items-center gap-2 group"
                  aria-label="Home"
                >
                  <div className="relative h-6 w-6 rounded-full overflow-hidden border border-[#b7ff33]/40 flex items-center justify-center bg-[#0a0a0c]">
                    <Image
                      src={tcLogo}
                      alt="Comridge Logo"
                      fill
                      sizes="24px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-display font-bold text-white text-base tracking-tight">Comridge</span>
                </a>
              </div>

              <div className="header-button">
                <a
                  href="/contact"
                  onClick={(e) => handleNavClick(e, "/contact")}
                  className="sap-btn-lime text-xs px-3.5 py-2 rounded-full font-bold"
                  aria-label="Get Started"
                >
                  Start
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu fixed top-0 left-0 h-full w-[300px] bg-[#141419] border-r border-[#252532] z-50 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#252532]">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="flex items-center gap-2"
              aria-label="Home"
            >
              <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[#b7ff33]/40 flex items-center justify-center bg-[#0a0a0c]">
                <Image
                  src={tcLogo}
                  alt="Comridge Logo"
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">Comridge</span>
            </a>
            <button
              onClick={() => setOpen(false)}
              className="p-2.5 text-slate-400 hover:text-white rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
          </div>

          <nav>
            <ul className="flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.to}>
                  <a
                    href={l.to}
                    onClick={(e) => handleNavClick(e, l.to)}
                    className={`block py-2.5 text-base font-medium transition-colors hover:text-[#b7ff33] ${
                      pathname === l.to ? "text-[#b7ff33] font-semibold" : "text-slate-300"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-6 mt-6 border-t border-[#252532]">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, "/contact")}
                className="sap-btn-lime w-full text-center py-3 rounded-full font-bold flex justify-center items-center gap-2"
                aria-label="Get Started"
              >
                <span>Get Started</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      </div>

      {/* Dim backdrop when menu is open */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
        />
      )}
    </>
  );
}
