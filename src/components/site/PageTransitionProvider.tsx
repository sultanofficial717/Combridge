"use client";

import React, { createContext, useContext, useEffect, useRef, useState, startTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import Lenis from "lenis";

const TransitionContext = createContext<{
  isTransitioning: boolean;
  lenisRef: React.MutableRefObject<Lenis | null>;
  triggerTransition: (href: string) => void;
}>({
  isTransitioning: false,
  lenisRef: { current: null },
  triggerTransition: () => {},
});

export const useTransitionContext = () => useContext(TransitionContext);

const WORDS = ["Hello", "你好", "नमस्ते", "Hola", "Bonjour", "مرحبا", "হ্যালো", "Olá", "ہیلو", "Hallo"];

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const wordsRef = useRef<HTMLDivElement | null>(null);
  const topCurveRef = useRef<HTMLDivElement | null>(null);
  const bottomCurveRef = useRef<HTMLDivElement | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const isTransitioningRef = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const preloaderShownRef = useRef(false);
  const [contentVisible, setContentVisible] = useState(false);

  // Initialize Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
    });

    lenisRef.current = lenis;

    let rafId: number;
    const scrollHandler = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(scrollHandler);
    };
    rafId = requestAnimationFrame(scrollHandler);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Map pathname to a user-friendly title
  const getPageTitle = (path: string) => {
    const cleanPath = path.replace(/^\/|\/$/g, "");
    if (!cleanPath) return "Home";
    
    if (cleanPath.includes("project") || cleanPath === "work") return "Our Portfolio";
    if (cleanPath.includes("service") || cleanPath === "services") return "Our Services";
    if (cleanPath.includes("process")) return "Our Process";
    if (cleanPath.includes("about")) return "About Us";
    if (cleanPath.includes("creator")) return "Creators";
    if (cleanPath.includes("contact")) return "Contact Us";

    return cleanPath
      .split("/")
      .pop()!
      .replace(/-/g, " ")
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  const getCurveY = () => {
    const h = window.innerHeight || 800;
    const curveHeight = topCurveRef.current?.offsetHeight || h * 0.1;
    return -(2.35 * curveHeight);
  };

  // Initial Boot Preloader
  useEffect(() => {
    const preloaderShown = sessionStorage.getItem("sitePreloaderShown");
    const isHome = pathname === "/";

    if (preloaderShown === "true") {
      preloaderShownRef.current = true;
      if (screenRef.current) gsap.set(screenRef.current, { yPercent: -114 });
      if (containerRef.current) gsap.set(containerRef.current, { visibility: "hidden", zIndex: -1 });
      document.body.classList.add("preloader-complete");
      setContentVisible(true);
      return;
    }

    // Run custom preloader cycling words
    if (!screenRef.current || !wordsRef.current) return;

    const tl = gsap.timeline();
    
    tl.set(screenRef.current, { yPercent: 0 });
    tl.set("main .once-in", { y: window.innerWidth > 540 ? "50vh" : "10vh" });
    tl.set(wordsRef.current, { opacity: 0, y: -54 });
    tl.set(wordsRef.current.querySelectorAll(".active"), { display: "none" });
    tl.set(wordsRef.current.querySelectorAll(".home-active"), { display: "block", opacity: 0 });
    tl.set(wordsRef.current.querySelector(".home-active-first"), { opacity: 1 });
    
    if (bottomCurveRef.current) {
      tl.set(bottomCurveRef.current, { scaleY: window.innerWidth > 540 ? 1 : 0.5 });
    }

    gsap.set("html", { cursor: "wait" });

    // Fade in words wrapper
    tl.to(wordsRef.current, { duration: 0.8, opacity: 1, y: -50, ease: "power4.out", delay: 0.6 });

    // Stagger word sequence
    const wordElements = wordsRef.current.querySelectorAll(".home-active:not(.home-active-last)");
    tl.to(wordElements, {
      duration: 0.01,
      opacity: 1,
      stagger: 0.16,
      ease: "none",
      onStart: () => {
        gsap.to(wordElements, { duration: 0.01, opacity: 0, stagger: 0.16, ease: "none", delay: 0.16 });
      }
    }, "=-.4");

    const lastWord = wordsRef.current.querySelector(".home-active-last");
    tl.to(lastWord, { duration: 0.01, opacity: 1, delay: 0.16 });

    // Slide up screen
    tl.to(screenRef.current, { duration: 0.8, yPercent: -114, ease: "power4.easeInOut", delay: 0.2 });
    
    if (bottomCurveRef.current) {
      tl.to(bottomCurveRef.current, { duration: 1, scaleY: 0, ease: "power4.easeInOut" }, "=-.8");
    }

    tl.to(wordsRef.current, { duration: 0.4, opacity: 0, ease: "linear" }, "=-.8");

    tl.set(screenRef.current, { yPercent: -114 });
    if (bottomCurveRef.current) {
      tl.set(bottomCurveRef.current, { scaleY: 0 });
    }

    // Animate once-in elements on the page
    tl.to("main .once-in", { duration: 1.4, y: "0vh", stagger: 0.06, ease: "expo.out", clearProps: "all" }, "=-.8");
    tl.set("html", { cursor: "auto" }, "=-1.2");

    tl.call(() => {
      sessionStorage.setItem("sitePreloaderShown", "true");
      preloaderShownRef.current = true;
      document.body.classList.add("preloader-complete");
      if (containerRef.current) {
        gsap.set(containerRef.current, { visibility: "hidden", zIndex: -1 });
      }
      lenisRef.current?.start();
    });

    setContentVisible(true);
  }, [pathname]);

  // Intercept click transitions
  const triggerTransition = (href: string) => {
    if (isTransitioningRef.current || pathname === href) return;

    isTransitioningRef.current = true;
    setIsTransitioning(true);
    lenisRef.current?.stop();

    if (!screenRef.current || !wordsRef.current) return;

    const title = getPageTitle(href);
    const tl = gsap.timeline();

    tl.set(containerRef.current, { visibility: "visible", zIndex: 9999, pointerEvents: "all" });
    tl.set(screenRef.current, { yPercent: 114 });
    tl.set(wordsRef.current, { opacity: 0, y: 0 });
    tl.set("html", { cursor: "wait" });

    if (topCurveRef.current) {
      tl.set(topCurveRef.current, { y: getCurveY(), transformOrigin: "bottom center" });
    }
    if (bottomCurveRef.current) {
      tl.set(bottomCurveRef.current, { scaleY: window.innerWidth > 540 ? 1 : 0.5 });
    }

    // Hide all language words and show only active page title
    tl.set(wordsRef.current.querySelectorAll(".home-active, .active"), { display: "none", opacity: 0 });
    
    const activeWord = wordsRef.current.querySelector(".active");
    if (activeWord) {
      activeWord.innerHTML = `${title}<span class="dot"></span>`;
      tl.set(activeWord, { display: "block", opacity: 1 });
    }

    // Slide up to overlay page
    tl.to(screenRef.current, { duration: 0.5, yPercent: 0, ease: "power4.in" });

    if (topCurveRef.current) {
      tl.to(topCurveRef.current, { duration: 0.4, y: getCurveY(), transformOrigin: "bottom center", ease: "power4.in" }, "=-.5");
    }

    // Reveal page name
    tl.to(wordsRef.current, { duration: 0.8, opacity: 1, y: -50, ease: "power4.out", delay: 0.05 });

    if (topCurveRef.current) {
      tl.set(topCurveRef.current, { y: getCurveY(), scale: -1, transformOrigin: "bottom center" });
    }

    tl.call(() => {
      setTimeout(() => {
        startTransition(() => {
          router.push(href);
        });
      }, 20);
    });
  };

  // Intercept normal browser navigation / Link clicks globally
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href]");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:") ||
        target.getAttribute("target") === "_blank"
      ) {
        return;
      }

      try {
        const targetUrl = new URL(target.getAttribute("href") ?? "", window.location.href);
        const currentUrl = new URL(window.location.href);

        if (
          targetUrl.pathname === currentUrl.pathname &&
          targetUrl.search === currentUrl.search
        ) {
          return;
        }

        if (targetUrl.origin === currentUrl.origin) {
          e.preventDefault();
          e.stopPropagation();
          triggerTransition(targetUrl.pathname);
        }
      } catch (err) {
        console.warn("Failed URL parsing in interceptor:", href, err);
      }
    };

    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
  }, [pathname]);

  // Handle route load and slide-out
  useEffect(() => {
    if (!isTransitioningRef.current) return;

    if (!screenRef.current) return;

    // Defer timeline creation to allow the new page component to mount
    const timer = setTimeout(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioningRef.current = false;
          setIsTransitioning(false);
          lenisRef.current?.scrollTo(0, { immediate: true });
          lenisRef.current?.start();
          if (containerRef.current) {
            gsap.set(containerRef.current, { visibility: "hidden", zIndex: -1, pointerEvents: "none" });
          }
        },
      });

      const onceInElements = document.querySelectorAll("main .once-in");
      const hasOnceIn = onceInElements.length > 0;

      tl.set(containerRef.current, { visibility: "visible", zIndex: 9999, pointerEvents: "all" });
      tl.set(screenRef.current, { yPercent: 0, force3D: true });
      
      if (hasOnceIn) {
        tl.set(onceInElements, { y: window.innerWidth > 540 ? "50vh" : "10vh" });
      }

      // Slide up and away
      tl.to(screenRef.current, { yPercent: -114, duration: 0.8, ease: "power3.inOut", force3D: true }, "+=0.1");
      
      if (bottomCurveRef.current) {
        tl.to(bottomCurveRef.current, { scaleY: 0, duration: 0.85, ease: "power3.inOut" }, "=-.6");
      }

      if (hasOnceIn) {
        tl.to(onceInElements, { duration: 1, y: "0vh", stagger: 0.05, ease: "expo.out", clearProps: "all" }, "=-.8");
      }

      tl.set("html", { cursor: "auto" }, "=-.6");
      tl.set(screenRef.current, { yPercent: 114 });

      if (bottomCurveRef.current) {
        tl.set(bottomCurveRef.current, { scaleY: window.innerWidth > 540 ? 1 : 0.5 });
      }
    }, 150); // 150ms delay gives Next.js/React plenty of time to mount the new page's DOM

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ isTransitioning, lenisRef, triggerTransition }}>
      {/* Preloader Elements */}
      <div ref={containerRef} className="loading-container fixed inset-0 z-[9999] pointer-events-none">
        <div ref={screenRef} className="loading-screen w-full h-full bg-[#831843] relative flex flex-col justify-between overflow-hidden">
          {/* Top Curve */}
          <div ref={topCurveRef} className="rounded-div-wrap top w-full h-[10vh] absolute top-[-4%] left-0 transform origin-top scale-y-[-1] z-[2]">
            <div className="rounded-div bg-[#831843] w-[154%] h-[750%] absolute left-1/2 transform -translate-x-1/2 -translate-y-[86.666%] rounded-b-[30%]" />
          </div>

          {/* Core Preloader Words */}
          <div ref={wordsRef} className="loading-words text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[3] pointer-events-none">
            {WORDS.map((w, index) => (
              <div
                key={index}
                className={`home-active text-white text-4xl md:text-6xl font-light tracking-wide absolute top-0 left-1/2 transform -translate-x-1/2 hidden whitespace-nowrap ${
                  index === 0 ? "home-active-first" : ""
                } ${index === WORDS.length - 1 ? "home-active-last" : ""}`}
              >
                {w}
                <span className="dot inline-block ml-1 w-3.5 h-3.5 bg-[#0891B2]" />
              </div>
            ))}
            <div className="active text-white text-4xl md:text-6xl font-light tracking-wide absolute top-0 left-1/2 transform -translate-x-1/2 hidden whitespace-nowrap">
              {getPageTitle(pathname)}
              <span className="dot inline-block ml-1 w-3.5 h-3.5 bg-[#0891B2]" />
            </div>
          </div>

          {/* Bottom Curve */}
          <div ref={bottomCurveRef} className="rounded-div-wrap bottom w-full h-[10vh] absolute bottom-0 left-0 z-[2] transform translate-y-[99%] origin-top">
            <div className="rounded-div bg-[#831843] w-[154%] h-[750%] absolute left-1/2 transform -translate-x-1/2 -translate-y-[86.666%] rounded-t-[30%]" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={contentVisible ? "content-visible" : "content-hidden invisible"}>
        {children}
      </div>
    </TransitionContext.Provider>
  );
}
