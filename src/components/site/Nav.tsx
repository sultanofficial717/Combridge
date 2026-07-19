"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTransitionContext } from "./PageTransitionProvider";
import tcLogo from "@/tc logo.jpeg";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    triggerTransition(href);
    setOpen(false);
  };

  return (
    <>
      <header className="site-header fixed top-0 w-full z-40 left-0 right-0 transition-all duration-500 ease-out translate-y-0">
        <div className="container mx-auto px-4 transition-all duration-300 text-center pt-4 md:pt-8">
          <div className="header-inner-wrappers bg-white/90 border border-[#FBCFE8] text-[#831843]/60 inline-flex items-center justify-between w-full lg:w-auto lg:justify-center rounded-full p-2.5 md:p-3 md:pl-6 relative z-30 backdrop-blur-md shadow-lg">
            {/* Desktop Logo & Brand */}
            <div className="hidden lg:flex items-center justify-center gap-10">
              <div className="header-logo">
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, "/")}
                  className="flex items-center gap-2.5 group"
                  aria-label="Home"
                >
                  <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[#FBCFE8] flex items-center justify-center bg-[#F1EEF5] transition-transform group-hover:scale-105">
                    <Image
                      src={tcLogo}
                      alt="Comridge Logo"
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-display font-bold text-[#831843] text-lg tracking-tight">Comridge</span>
                </a>
              </div>
 
              {/* Desktop Menu Links */}
              <div className="header-menu">
                <nav className="component primary-navigation flex" role="navigation" aria-label="Main Menu">
                  <ul className="main-navigation flex gap-2">
                    {links.map((l) => (
                      <li key={l.to} className="nav-item">
                        <a
                          href={l.to}
                          onClick={(e) => handleNavClick(e, l.to)}
                          className={`inline-block px-4 py-2.5 text-sm font-medium transition-colors hover:text-[#EC4899] rounded-full ${
                            pathname === l.to
                              ? "text-[#EC4899] bg-[#F1EEF5]"
                              : "text-[#831843]/80"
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
                  className="header-cta-buttons button-slide bg-[#0891B2] text-white hover:bg-[#0e7490] font-semibold text-sm px-6 py-3 rounded-full transition-colors flex items-center justify-center cursor-pointer shadow-[0_4px_20px_rgba(8,145,178,0.2)]"
                  aria-label="Book a call"
                >
                  <div className="button-text-wrapper">
                    <span className="button-text">Book a call</span>
                    <span className="button-text button-text-hover" aria-hidden="true">
                      Book a call
                    </span>
                  </div>
                </a>
              </div>
            </div>
 
            {/* Mobile Header Version */}
            <div className="lg:hidden flex items-center justify-between w-full px-2">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="mobile-menu-toggle p-2 text-[#831843] hover:bg-[#F1EEF5] rounded-full transition-colors"
                aria-label="Toggle navigation"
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
                  <div className="relative h-6 w-6 rounded-full overflow-hidden border border-[#FBCFE8] flex items-center justify-center bg-[#F1EEF5]">
                    <Image
                      src={tcLogo}
                      alt="Comridge Logo"
                      fill
                      sizes="24px"
                      className="object-cover"
                    />
                  </div>
                  <span className="font-display font-bold text-[#831843] text-base tracking-tight">Comridge</span>
                </a>
              </div>
 
              <div className="header-button">
                <a
                  href="/contact"
                  onClick={(e) => handleNavClick(e, "/contact")}
                  className="bg-[#0891B2] text-white font-bold text-xs px-4 py-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Book a call"
                >
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
 
      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu fixed top-0 left-0 h-full w-[300px] bg-white border-r border-[#FBCFE8] z-50 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#FBCFE8]">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className="flex items-center gap-2"
              aria-label="Home"
            >
              <div className="relative h-7 w-7 rounded-full overflow-hidden border border-[#FBCFE8] flex items-center justify-center bg-[#F1EEF5]">
                <Image
                  src={tcLogo}
                  alt="Comridge Logo"
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
              <span className="font-display font-bold text-[#831843] text-lg tracking-tight">Comridge</span>
            </a>
            <button
              onClick={() => setOpen(false)}
              className="p-2 text-[#831843] hover:bg-[#F1EEF5] rounded-full transition-colors"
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
                    className={`block py-2 text-lg font-medium transition-colors hover:text-[#EC4899] ${
                      pathname === l.to ? "text-[#EC4899]" : "text-[#831843]/70"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-6 mt-6 border-t border-[#FBCFE8]">
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, "/contact")}
                className="block button-slide w-full bg-[#0891B2] text-white text-center py-3 px-6 rounded-full font-semibold hover:bg-[#0e7490] transition-colors"
                aria-label="Book a call"
              >
                <div className="button-text-wrapper">
                  <span className="button-text">Book a call</span>
                  <span className="button-text button-text-hover" aria-hidden="true">
                    Book a call
                  </span>
                </div>
              </a>
            </div>
          </nav>
        </div>
      </div>
 
      {/* Dim backdrop when menu is open */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}
    </>
  );
}
