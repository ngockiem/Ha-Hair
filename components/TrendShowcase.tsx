"use client";

import { Fragment, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SalonImage } from "@/components/SalonImage";
import { TREND_SLIDES } from "@/lib/salon-data";

interface TrendShowcaseProps {
  onSelectBookingStyle: (serviceName: string, styleNote: string) => void;
}

export function TrendShowcase({ onSelectBookingStyle }: TrendShowcaseProps) {
  const [current, setCurrent] = useState(0);
  const [showingBack, setShowingBack] = useState(false);

  const goTo = (nextIdx: number) => {
    const target = (nextIdx + TREND_SLIDES.length) % TREND_SLIDES.length;
    setCurrent(target);
    setShowingBack(false);
  };

  const activeSlide = TREND_SLIDES[current];
  const insetSrc = showingBack ? activeSlide.image : activeSlide.backImage;
  const insetAlt = showingBack
    ? `Góc chính diện ${activeSlide.title}`
    : `Góc sau ${activeSlide.title}`;

  const upcomingOffsets = [1, 2, 3];

  return (
    <section
      id="xu-huong"
      className="luxury-champagne-bg text-espresso border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 sm:py-section-sm lg:py-section-lg">
        {/* Section Main Header */}
        <div className="flex items-end justify-between gap-3 sm:gap-gutter-md mb-6 sm:mb-10">
          <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
            Trình diễn <span className="italic text-brass-deep">xu hướng</span>
          </h2>
          <div className="flex items-center gap-gutter-md shrink-0">
            <span className="font-mono text-mono-md tabular-nums text-brass-deep">
              0{current + 1} / 0{TREND_SLIDES.length}
            </span>
          </div>
        </div>

        {/* Editorial Lookbook Spread */}
        <div className="relative lg:px-10">
          {/* Left / Right Editorial Controls (Desktop) */}
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            aria-label="Kiểu tóc trước"
            className="hidden lg:flex flex-col items-center justify-center gap-1.5 w-12 h-16 absolute left-0 top-44 z-30 group text-brass-deep hover:text-espresso transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass rounded-lg cursor-pointer"
          >
            <ChevronLeft
              className="w-7 h-7 stroke-[1.25] transition-transform duration-state-change group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm leading-none tracking-wide text-light-on-surface-variant group-hover:text-espresso">
              Trước
            </span>
          </button>

          <button
            type="button"
            onClick={() => goTo(current + 1)}
            aria-label="Kiểu tóc tiếp theo"
            className="hidden lg:flex flex-col items-center justify-center gap-1.5 w-12 h-16 absolute right-0 top-44 z-30 group text-brass-deep hover:text-espresso transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass rounded-lg cursor-pointer"
          >
            <ChevronRight
              className="w-7 h-7 stroke-[1.25] transition-transform duration-state-change group-hover:translate-x-1"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm leading-none tracking-wide text-light-on-surface-variant group-hover:text-espresso">
              Tiếp
            </span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-10 items-start">
            {/* Left Column: Main Selected Hairstyle + Small Lowered Back-View Inset */}
            <div className="order-2 lg:order-1 lg:col-span-5 relative lg:pl-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-warm-alabaster shadow-sm">
                {TREND_SLIDES.map((slide, idx) => {
                  const isFrontActive = idx === current && !showingBack;
                  const isBackActive = idx === current && showingBack;
                  return (
                    <Fragment key={slide.title}>
                      <motion.div
                        initial={false}
                        animate={{
                          opacity: isFrontActive ? 1 : 0,
                          scale: isFrontActive ? 1 : 1.03,
                        }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ zIndex: isFrontActive ? 2 : 1 }}
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        aria-hidden={!isFrontActive}
                      >
                        <SalonImage
                          src={slide.image}
                          alt={slide.title}
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                      <motion.div
                        initial={false}
                        animate={{
                          opacity: isBackActive ? 1 : 0,
                          scale: isBackActive ? 1 : 1.03,
                        }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ zIndex: isBackActive ? 2 : 1 }}
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        aria-hidden={!isBackActive}
                      >
                        <SalonImage
                          src={slide.backImage}
                          alt={`Góc sau ${slide.title}`}
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 100vw, 440px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                    </Fragment>
                  );
                })}
              </div>

              {/* Small Back-View Inset */}
              <button
                type="button"
                onClick={() => setShowingBack((prev) => !prev)}
                aria-label="Xem góc sau của kiểu tóc"
                className="group absolute bottom-3 left-2 lg:-left-3 sm:bottom-4 z-20 w-20 sm:w-28 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer"
              >
                <div className="p-0.5 bg-warm-alabaster border border-light-outline-variant shadow-md transition-transform duration-state-change group-hover:-translate-y-0.5">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
                    <SalonImage
                      src={insetSrc}
                      alt={insetAlt}
                      fill
                      loading="eager"
                      fadeIn={false}
                      sizes="(max-width: 640px) 80px, 112px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <span className="mt-1.5 inline-block font-label text-label-sm text-espresso bg-warm-alabaster px-2 py-0.5 border border-light-outline-variant shadow-sm">
                  {showingBack ? "Góc trước" : "Góc sau"}
                </span>
              </button>
            </div>

            {/* Right Column: Title, Specs, Uniform Vertical Upcoming Hairstyles, CTA & Copy */}
            <div className="order-1 lg:order-2 lg:col-span-7 lg:pr-4 flex flex-col gap-5 sm:gap-7 pt-1">
              {/* Title & 5-Column Spec Strip */}
              <div className="flex flex-col gap-4 sm:gap-5">
                <motion.h3
                  key={`title-${current}`}
                  initial={{ opacity: 0.45, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-display-lg-mobile sm:text-display-lg lg:text-display-xl text-espresso leading-none tracking-tight"
                >
                  {activeSlide.title}
                </motion.h3>

                <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant border-y border-light-outline-variant py-3">
                  <div className="py-1.5 sm:py-0 sm:pr-4 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      Phom tóc
                    </span>
                    <span className="font-body text-body-md text-espresso">
                      {activeSlide.shape}
                    </span>
                  </div>
                  <div className="py-1.5 sm:py-0 sm:px-4 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      Khuôn mặt
                    </span>
                    <span className="font-body text-body-md text-espresso">
                      {activeSlide.face}
                    </span>
                  </div>
                  <div className="py-1.5 sm:py-0 sm:px-4 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      Chất tóc
                    </span>
                    <span className="font-body text-body-md text-espresso">
                      {activeSlide.hair}
                    </span>
                  </div>
                  <div className="py-1.5 sm:py-0 sm:px-4 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      Thời lượng
                    </span>
                    <span className="font-mono text-mono-md tabular-nums text-espresso">
                      {activeSlide.time}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 py-1.5 sm:py-0 sm:pl-4 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      Chi phí
                    </span>
                    <span className="font-mono text-mono-md tabular-nums text-espresso">
                      {activeSlide.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right-Column Uniform Vertical Upcoming Hairstyles */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5">
                {upcomingOffsets.map((offset) => {
                  const targetIdx = (current + offset) % TREND_SLIDES.length;
                  const targetSlide = TREND_SLIDES[targetIdx];
                  return (
                    <button
                      key={`${current}-${offset}`}
                      type="button"
                      onClick={() => goTo(targetIdx)}
                      className="group text-left flex flex-col gap-1.5 sm:gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass rounded-lg sm:rounded-none cursor-pointer"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg sm:rounded-none bg-warm-alabaster border border-light-outline-variant shadow-sm transition-all duration-state-change group-hover:border-subtle-brass group-hover:-translate-y-0.5">
                        <SalonImage
                          src={targetSlide.image}
                          alt={targetSlide.title}
                          fill
                          loading="eager"
                          fadeIn={false}
                          sizes="(max-width: 640px) 120px, 200px"
                          className="object-cover object-top transition-transform duration-image-hover group-hover:scale-105"
                        />
                      </div>
                      <span className="font-title text-label-sm sm:text-body-md text-espresso group-hover:text-brass-deep leading-snug sm:pb-1.5 sm:border-b border-light-outline-variant group-hover:border-subtle-brass transition-colors duration-state-change line-clamp-2">
                        {targetSlide.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Actions & Editorial Copy */}
              <div className="flex flex-col gap-3 sm:gap-4 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href="#dat-lich"
                      onClick={() =>
                        onSelectBookingStyle(
                          activeSlide.bookingService,
                          `Quan tâm kiểu tóc: ${activeSlide.title}`
                        )
                      }
                      className="btn-salon-silk inline-flex items-center gap-1.5 sm:gap-2 bg-espresso text-on-espresso px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-full font-label text-label-sm uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass"
                    >
                      <span>Đặt lịch kiểu này</span>
                      <ArrowRight className="w-4 h-4 btn-salon-arrow" aria-hidden="true" />
                    </a>

                    {/* Trend Quick Dots (Desktop/Tablet) */}
                    <div className="hidden sm:flex items-center gap-1.5 pl-2" aria-label="Chọn xu hướng">
                      {TREND_SLIDES.map((s, idx) => (
                        <button
                          key={s.title}
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={`Xu hướng ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-state-change cursor-pointer ${
                            idx === current
                              ? "w-5 bg-brass-deep"
                              : "w-1.5 bg-light-outline-variant hover:bg-subtle-brass"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Mobile Prev / Next */}
                  <div className="flex lg:hidden items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goTo(current - 1)}
                      aria-label="Kiểu tóc trước"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-subtle-brass bg-warm-alabaster text-espresso hover:bg-brass-tint transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(current + 1)}
                      aria-label="Kiểu tóc tiếp theo"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-subtle-brass bg-warm-alabaster text-espresso hover:bg-brass-tint transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty leading-relaxed">
                  {activeSlide.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
