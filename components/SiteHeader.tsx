"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const NAV_ITEMS = [
  { id: "kieu-toc", num: "01", label: "Kiểu tóc", sub: "Bộ sưu tập phom dáng tự nhiên" },
  { id: "xu-huong", num: "02", label: "Xu hướng", sub: "Trình diễn phong cách nổi bật" },
  { id: "dich-vu", num: "03", label: "Dịch vụ", sub: "Nghệ thuật chăm sóc tinh giản" },
  { id: "bang-gia", num: "04", label: "Bảng giá", sub: "Mức giá khởi điểm theo chất tóc" },
  { id: "khong-gian", num: "05", label: "Không gian", sub: "Chốn dừng chân yên bình giữa Đồng Xoài" },
];

export function SiteHeader() {
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollToTop, scrollToTarget, stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    let ticking = false;

    function updateActiveNav() {
      ticking = false;
      const offset = Math.min(200, Math.max(120, window.innerHeight * 0.25));
      const scrollPos = window.scrollY + offset;

      const getSectionTop = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return el.getBoundingClientRect().top + window.scrollY;
      };

      const bookingTop = getSectionTop("dat-lich");
      if (bookingTop !== null && scrollPos >= bookingTop) {
        setActiveNav(null);
        return;
      }

      let matched: string | null = null;
      for (const item of NAV_ITEMS) {
        const top = getSectionTop(item.id);
        if (top !== null && scrollPos >= top) {
          matched = item.id;
        }
      }
      setActiveNav(matched);
    }

    function handleScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveNav);
        ticking = true;
      }
    }

    updateActiveNav();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      stopScroll();
    } else {
      document.body.style.overflow = "";
      startScroll();
    }
    return () => {
      document.body.style.overflow = "";
      startScroll();
    };
  }, [isMenuOpen, stopScroll, startScroll]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTop();
  };

  const handleMobileNavigate = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (targetId !== "dat-lich") {
      setActiveNav(targetId);
    }
    setIsMenuOpen(false);
    window.setTimeout(() => {
      scrollToTarget(targetId);
    }, 60);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full flex justify-center px-4 md:px-gutter-md pt-2.5 pb-1 pointer-events-none">
        <div className="pointer-events-auto w-full md:w-auto inline-flex items-center justify-between gap-3 md:gap-6 lg:gap-10 pl-4 pr-2 py-2 md:px-5 lg:px-7 md:py-2.5 rounded-full bg-warm-alabaster/95 backdrop-blur-sm border border-light-outline-variant shadow-sm">
          <a
            href="#"
            onClick={handleLogoClick}
            aria-label="Hạ Studio — Về đầu trang"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass rounded-lg"
          >
            <BrandLockup size="sm" as="span" />
          </a>

          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`top-nav-link px-3.5 py-1.5 rounded-full font-body text-body-md text-light-on-surface-variant ${
                  activeNav === item.id ? "is-active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#dat-lich"
              className="btn-salon-silk inline-flex items-center justify-center bg-espresso text-on-espresso px-3.5 py-1.5 md:px-5 md:py-2 rounded-full font-label text-label-sm md:text-label-lg uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass whitespace-nowrap"
            >
              Đặt lịch
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu-drawer"
              className={`md:hidden menu-trigger-btn relative w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center justify-center gap-1.5 hover:border-subtle-brass transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer touch-manipulation ${
                isMenuOpen ? "is-open" : ""
              }`}
            >
              <span className="menu-trigger-line menu-trigger-line--top w-4 h-0.5 rounded-full bg-espresso block pointer-events-none" />
              <span className="menu-trigger-line menu-trigger-line--bottom w-3 h-0.5 rounded-full bg-brass-deep block self-end mr-2.5 pointer-events-none" />
            </button>
          </div>
        </div>
      </header>

      {/* Unique Editorial Arched Curtain Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIsMenuOpen(false)}
            className="md:hidden fixed inset-0 z-[60] bg-espresso/40 backdrop-blur-[1px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.aside
            key="mobile-drawer"
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng Hạ Studio"
            data-lenis-prevent
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 bottom-0 z-[70] bg-warm-alabaster border-t border-light-outline-variant rounded-t-3xl shadow-2xl px-5 pt-3 pb-7 max-h-[88vh] overflow-y-auto"
          >
            {/* Signature Arch Handle & Header */}
            <div className="flex flex-col items-center mb-4">
              <span className="w-10 h-1 rounded-full bg-light-outline-variant mb-3" aria-hidden="true" />
              <div className="w-full flex items-center justify-between pb-3 border-b border-light-outline-variant">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-brass-deep" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                    Khám phá Hạ Studio
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low flex items-center justify-center text-espresso hover:border-subtle-brass transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer touch-manipulation"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Staggered Editorial Navigation List */}
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeNav === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleMobileNavigate(e, item.id)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.04 + idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`group flex items-center justify-between px-4 py-3 rounded-2xl border transition-colors duration-200 touch-manipulation ${
                      isActive
                        ? "bg-brass-tint border-subtle-brass"
                        : "border-light-outline-variant bg-warm-alabaster hover:border-subtle-brass"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="font-mono text-label-sm tabular-nums text-brass-deep">
                        {item.num}
                      </span>
                      <div className="flex flex-col">
                        <span
                          className={`font-headline text-title-lg leading-tight ${
                            isActive ? "text-brass-deep" : "text-espresso"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-body text-label-sm text-light-on-surface-variant">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full bg-brass-deep transition-all duration-300 ${
                          isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                        aria-hidden="true"
                      />
                      <ArrowUpRight className="w-4 h-4 text-brass-deep" aria-hidden="true" />
                    </div>
                  </motion.a>
                );
              })}
            </nav>

            {/* Salon Quick Info & CTA inside Drawer */}
            <div className="mt-4 pt-4 border-t border-light-outline-variant flex flex-col gap-3">
              <div className="rounded-2xl bg-light-surface-container-low px-4 py-3 flex flex-col gap-1">
                <span className="font-body text-body-md text-espresso">
                  128 Đường Hùng Vương, P. Bình Phước, T. Đồng Nai
                </span>
                <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant">
                  Thứ 3 – CN · 09:30 – 20:00 · 0271 389 4210
                </span>
              </div>
              <a
                href="#dat-lich"
                onClick={(e) => handleMobileNavigate(e, "dat-lich")}
                className="btn-salon-silk w-full inline-flex items-center justify-center gap-2 bg-espresso text-on-espresso px-6 py-3.5 rounded-full font-label text-label-lg uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass touch-manipulation"
              >
                <span>Đặt lịch hẹn ngay</span>
                <ArrowRight className="w-4 h-4 btn-salon-arrow" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
