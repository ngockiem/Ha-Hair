"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import Lenis from "lenis";

interface SmoothScrollContextValue {
  scrollToTop: () => void;
  scrollToTarget: (target: string | HTMLElement) => void;
  stopScroll: () => void;
  startScroll: () => void;
}

const fallbackScrollToTop = () => {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

const fallbackScrollToTarget = (target: string | HTMLElement) => {
  if (typeof window === "undefined") return;
  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: fallbackScrollToTop,
  scrollToTarget: fallbackScrollToTarget,
  stopScroll: () => {},
  startScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    function handleAnchorClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        e.preventDefault();
        lenis.start();
        lenis.scrollTo(0, { duration: 1.1 });
        return;
      }

      const id = href.slice(1);
      const dest = document.getElementById(id);
      if (dest) {
        e.preventDefault();
        lenis.start();
        lenis.scrollTo(dest, { offset: -84, duration: 1.1 });
      }
    }

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTop = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      fallbackScrollToTop();
    }
  }, []);

  const scrollToTarget = useCallback((target: string | HTMLElement) => {
    const lenis = lenisRef.current;
    const el =
      typeof target === "string"
        ? document.getElementById(target.replace(/^#/, ""))
        : target;
    if (!el) return;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(el, { offset: -84, duration: 1.1 });
    } else {
      fallbackScrollToTarget(el);
    }
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({ scrollToTop, scrollToTarget, stopScroll, startScroll }),
    [scrollToTop, scrollToTarget, stopScroll, startScroll]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
