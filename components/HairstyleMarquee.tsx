"use client";

import { SalonImage } from "@/components/SalonImage";
import { MARQUEE_ROWS } from "@/lib/salon-data";

export function HairstyleMarquee() {
  return (
    <section
      id="kieu-toc"
      className="border-t border-light-outline-variant w-full overflow-hidden py-10 sm:py-section-sm lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin mb-6 sm:mb-10 text-center">
        <div className="flex flex-col items-center gap-2 sm:gap-gutter-md">
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
              Bộ sưu tập kiểu tóc
            </span>
            <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
              Những phom dáng <span className="italic text-brass-deep">được yêu thích nhất</span>
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant sm:bento-note-width mx-auto text-pretty">
            Mỗi thiết kế được tinh chỉnh theo đường nét gương mặt, chất tóc tự nhiên và phong cách hàng ngày của bạn.
          </p>
        </div>
      </div>

      {/* 3-Row Full-Width Bento Marquee Container */}
      <div className="w-full bento-marquee-mask flex flex-col gap-4 sm:gap-5">
        {MARQUEE_ROWS.map((row, rowIdx) => {
          const trackAnimClass =
            row.direction === "left-slow"
              ? "bento-track-left-slow"
              : row.direction === "right"
                ? "bento-track-right"
                : "bento-track-left-fast";

          const duplicatedItems = [...row.items, ...row.items];

          return (
            <div key={rowIdx} className="bento-marquee-row relative flex items-center overflow-hidden py-1.5 sm:py-2">
              <div className={`bento-marquee-track ${trackAnimClass} w-max shrink-0 flex items-stretch will-change-transform`}>
                {duplicatedItems.map((item, idx) => (
                  <article
                    key={`${rowIdx}-${idx}-${item.title}`}
                    className={`bento-marquee-card shrink-0 w-72 sm:w-80 md:w-96 mr-4 sm:mr-5 border border-light-outline-variant rounded-md p-3 flex items-stretch gap-3.5 transition-colors duration-state-change hover:border-subtle-brass ${
                      item.tone === "alabaster"
                        ? "bg-warm-alabaster"
                        : "bg-light-surface-container-low"
                    }`}
                  >
                    <div className="relative w-28 sm:w-36 shrink-0 aspect-[4/3] overflow-hidden rounded bg-light-surface-container">
                      <SalonImage
                        src={item.image}
                        alt={item.title}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 112px, 144px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-label-sm uppercase tracking-wider text-brass-deep">
                          {item.category}
                        </span>
                        <h3 className="font-headline text-title-lg text-espresso leading-snug">
                          {item.title}
                        </h3>
                        <p className="font-body text-label-sm tracking-normal text-light-on-surface-variant line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                      <span className="font-label text-label-sm tracking-normal text-light-on-surface-variant pt-1.5">
                        {item.suitable}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
