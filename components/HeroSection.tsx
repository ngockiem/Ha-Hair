"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { SalonImage } from "@/components/SalonImage";
import { HERO_SLIDES } from "@/lib/salon-data";

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [sheenKey, setSheenKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((nextIdx: number) => {
    setCurrent((prev) => {
      const normalized = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === prev) return prev;
      return normalized;
    });
    setSheenKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
      setSheenKey((k) => k + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, current]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section className="relative overflow-hidden hero-sunlit-bg">
      {/* Diagonal Sunlight Rays */}
      <div className="absolute inset-0 hero-sunbeams pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin pt-6 pb-10 sm:pt-8 sm:pb-section-sm lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl items-center">
          {/* Left Editorial Display Stack */}
          <div className="lg:col-span-5 relative z-20 flex flex-col items-start gap-3 sm:gap-gutter-md lg:pr-4">
            <span className="w-10 sm:w-12 h-px bg-subtle-brass block" aria-hidden="true" />
            <BrandLockup size="hero" as="h1" studioAccent />
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant max-w-md text-pretty leading-relaxed">
              Chăm chút mái tóc tự nhiên, nhẹ nhàng và tôn đường nét riêng của bạn — để mỗi ngày bước ra phố đều thấy tự tin và thoải mái.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-gutter-md pt-1 sm:pt-gutter-xs w-full sm:w-auto">
              <a
                href="#dat-lich"
                className="btn-salon-silk flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-espresso text-on-espresso px-4 py-3 sm:px-7 sm:py-3.5 rounded-full font-label text-label-sm sm:text-label-lg uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass"
              >
                <span>Đặt lịch</span>
                <ArrowRight className="w-4 h-4 btn-salon-arrow" aria-hidden="true" />
              </a>
              <a
                href="#kieu-toc"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-warm-alabaster text-espresso border border-light-outline-variant px-4 py-3 sm:px-7 sm:py-3.5 rounded-full font-label text-label-sm sm:text-label-lg uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:border-subtle-brass hover:text-brass-deep"
              >
                <Sparkles className="w-4 h-4 text-brass-deep" aria-hidden="true" />
                <span className="sm:hidden">Bộ sưu tập</span>
                <span className="hidden sm:inline">Bộ sưu tập tóc</span>
              </a>
            </div>
          </div>

          {/* Right Centerpiece: Spacious Sculpted Hair Frame + Colored Clip-Path Layers + Back-View Inset */}
          <div className="lg:col-span-7 relative flex flex-col sm:block items-center justify-center pb-4 sm:pb-6">
            {/* Warm Radial Light Glow Behind Portrait */}
            <div className="absolute inset-0 hero-portrait-glow pointer-events-none" aria-hidden="true" />

            <div
              id="hero-slide-showcase"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (Math.abs(delta) > 36) {
                  goTo(delta < 0 ? current + 1 : current - 1);
                }
                touchStartX.current = null;
              }}
              className="hero-showcase relative w-full max-w-2xl mx-auto"
            >
              <div className="relative w-full">
                {/* Decorative Animated Stylized 5-Petal Lotus Layers + Fine Brass Line Contour */}
                <div
                  className="absolute inset-0 clip-lotus-bloom bg-subtle-brass/25 animate-clip-float-slow pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 clip-lotus-bloom lotus-gradient-fill animate-clip-breathe pointer-events-none"
                  aria-hidden="true"
                />
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full animate-clip-float-reverse pointer-events-none"
                >
                  <path
                    d="M 50,0 C 58,9 63,20 64,30 C 74,18 86,16 94,26 C 89,39 82,48 74,54 C 86,50 96,54 100,68 C 86,86 68,97 50,100 C 32,97 14,86 0,68 C 4,54 14,50 26,54 C 18,48 11,39 6,26 C 14,16 26,18 36,30 C 37,20 42,9 50,0 Z"
                    fill="none"
                    stroke="#C98A7B"
                    strokeOpacity="0.55"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Main Sculpted Front Hairstyle Frame (All 4 slides pre-mounted for zero-lag crossfade) */}
                <div className="relative z-10 w-full aspect-[4/3] overflow-hidden clip-couture-arch p-0.5 bg-warm-alabaster shadow-md">
                  <div className="relative w-full h-full overflow-hidden clip-couture-arch bg-light-surface-container">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === current;
                      return (
                        <motion.div
                          key={slide.image}
                          initial={false}
                          animate={{
                            opacity: isActive ? 1 : 0,
                            scale: isActive ? 1 : 1.04,
                          }}
                          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          style={{ zIndex: isActive ? 2 : 1 }}
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden={!isActive}
                        >
                          <div className={`relative w-full h-full ${isActive ? "animate-hero-zoom-out" : ""}`}>
                            <SalonImage
                              src={slide.image}
                              alt={slide.alt}
                              fill
                              priority={idx === 0}
                              loading="eager"
                              fadeIn={false}
                              sizes="(max-width: 768px) 100vw, 672px"
                              className="object-cover object-top"
                            />
                          </div>
                        </motion.div>
                      );
                    })}
                    <div
                      key={`sheen-${sheenKey}`}
                      className={`hero-sheen-sweep absolute inset-y-0 w-1/2 z-10 ${
                        sheenKey > 0 ? "is-sweeping" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Smaller Protruding Back-View Hairstyle (Slender Boutique Mirror Arch) */}
                <div className="absolute -bottom-4 right-2 sm:-bottom-5 sm:right-2 z-20 w-24 sm:w-32 pointer-events-none">
                  <div className="relative w-full aspect-[3/4] overflow-hidden clip-slender-arch p-0.5 bg-warm-alabaster shadow-md">
                    <div className="relative w-full h-full overflow-hidden clip-slender-arch bg-brass-tint">
                      {HERO_SLIDES.map((slide, idx) => {
                        const isActive = idx === current;
                        return (
                          <motion.div
                            key={slide.backImage}
                            initial={false}
                            animate={{
                              opacity: isActive ? 1 : 0,
                              scale: isActive ? 1 : 1.05,
                            }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            style={{ zIndex: isActive ? 2 : 1 }}
                            className="absolute inset-0 w-full h-full"
                            aria-hidden={!isActive}
                          >
                            <div className={`relative w-full h-full ${isActive ? "animate-hero-zoom-out" : ""}`}>
                              <SalonImage
                                src={slide.backImage}
                                alt={slide.backAlt}
                                fill
                                priority={idx === 0}
                                loading="eager"
                                fadeIn={false}
                                sizes="(max-width: 768px) 96px, 128px"
                                className="object-cover object-top"
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive 4-Slide Hairstyle Bar */}
              <div className="relative z-30 mt-8 sm:mt-0 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-warm-alabaster border border-light-outline-variant shadow-sm sm:absolute sm:left-4 sm:-bottom-4">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  aria-label="Kiểu tóc trước"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-light-outline-variant text-espresso hover:border-subtle-brass hover:text-brass-deep transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <div className="flex flex-col min-w-36">
                  <span className="font-label text-label-sm text-espresso font-medium whitespace-nowrap">
                    {activeSlide.label}
                  </span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-label-sm text-brass-deep tabular-nums">
                      0{current + 1} / 0{HERO_SLIDES.length}
                    </span>
                    <div className="flex items-center gap-1">
                      {HERO_SLIDES.map((slide, idx) => (
                        <button
                          key={slide.label}
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={`Kiểu tóc ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-state-change cursor-pointer ${
                            idx === current
                              ? "w-4 bg-brass-deep"
                              : "w-1.5 bg-light-outline-variant hover:bg-subtle-brass"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => goTo(current + 1)}
                  aria-label="Kiểu tóc tiếp theo"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-light-outline-variant text-espresso hover:border-subtle-brass hover:text-brass-deep transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
