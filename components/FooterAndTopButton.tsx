"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const SHOW_AFTER_SCROLL_PX = 420;
const BASE_BOTTOM_GAP_PX = 24;
const FOOTER_CLEARANCE_PX = 16;

export function FooterAndTopButton() {
  const { scrollToTop } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [footerLift, setFooterLift] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateButtonState = () => {
      ticking = false;
      const scrollY = window.scrollY;
      setIsVisible(scrollY > SHOW_AFTER_SCROLL_PX);

      const footer = footerRef.current;
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const overlap = window.innerHeight - footerRect.top;
        setFooterLift(
          overlap > 0
            ? Math.max(0, Math.ceil(overlap - BASE_BOTTOM_GAP_PX + FOOTER_CLEARANCE_PX))
            : 0
        );
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateButtonState);
        ticking = true;
      }
    };

    updateButtonState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <footer
        ref={footerRef}
        className="border-t border-light-outline-variant bg-warm-alabaster"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-6 sm:py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-gutter-md text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-gutter-md">
            <BrandLockup size="md" as="div" />
            <span className="font-body text-body-md text-light-on-surface-variant">
              <span className="hidden sm:inline">· </span>
              128 Đường Hùng Vương, Phường Bình Phước, Tỉnh Đồng Nai
            </span>
          </div>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-2.5 sm:gap-gutter-lg pt-3 sm:pt-0 border-t sm:border-t-0 border-light-outline-variant">
            <div className="flex items-center justify-center gap-5 sm:gap-gutter-lg">
              <a
                href="#kieu-toc"
                className="font-body text-body-md text-light-on-surface-variant hover:text-espresso transition-colors duration-state-change"
              >
                Kiểu tóc
              </a>
              <a
                href="#bang-gia"
                className="font-body text-body-md text-light-on-surface-variant hover:text-espresso transition-colors duration-state-change"
              >
                Bảng giá
              </a>
            </div>
            <span className="font-mono text-body-md sm:text-mono-md tabular-nums text-light-on-surface-variant">
              © 2026 Hạ Studio
            </span>
          </div>
        </div>
      </footer>

      {/* Boutique Hair-Salon Page Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            key="page-top-button"
            type="button"
            onClick={scrollToTop}
            aria-label="Lên đầu trang"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ bottom: `${BASE_BOTTOM_GAP_PX + footerLift}px` }}
            className="fixed right-4 sm:right-6 z-40 group inline-flex items-center gap-2 bg-warm-alabaster text-espresso border border-light-outline-variant rounded-full pl-1.5 pr-3.5 py-1.5 sm:pl-2 sm:pr-4 sm:py-2 shadow-md transition-colors duration-300 hover:border-subtle-brass hover:bg-brass-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer touch-manipulation"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-espresso text-on-espresso flex items-center justify-center transition-colors duration-300 group-hover:bg-brass-deep">
              <ArrowUp
                className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="font-label text-label-sm uppercase tracking-widest text-espresso">
              TOP
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
