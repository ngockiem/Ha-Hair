"use client";

import { SalonImage } from "@/components/SalonImage";
import { SALON_SPACES } from "@/lib/salon-data";

export function SpaceGallerySection() {
  return (
    <section id="khong-gian" className="border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 sm:py-section-sm lg:py-section-lg">
        <div className="flex flex-col items-center text-center gap-2 sm:gap-gutter-sm mb-6 sm:mb-12">
          <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
            Không gian salon
          </span>
          <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
            Chốn dừng chân yên bình <span className="italic text-brass-deep">giữa Đồng Xoài</span>
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant sm:bento-note-width mx-auto text-pretty">
            Từ mặt tiền vòm gỗ ấm áp đến phòng gội dưỡng sinh tách biệt, mỗi góc nhỏ đều được thiết kế để bạn thả lỏng hoàn toàn.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-gutter-md">
          {SALON_SPACES.map((space) => {
            const mobileColClass = space.mobileFull ? "col-span-2" : "col-span-1";
            const aspectClass = space.mobileFull
              ? "aspect-[16/10] md:aspect-auto md:h-72"
              : "aspect-[4/3] md:aspect-auto md:h-72";

            return (
              <figure
                key={space.number}
                className={`${mobileColClass} ${space.desktopCols} group rounded-2xl overflow-hidden border border-light-outline-variant bg-warm-alabaster flex flex-col transition-all duration-state-change hover:border-subtle-brass hover:shadow-sm`}
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-light-surface-container-low`}>
                  <SalonImage
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes={
                      space.desktopCols === "md:col-span-5"
                        ? "(max-width: 768px) 100vw, 520px"
                        : space.desktopCols === "md:col-span-4"
                          ? "(max-width: 768px) 50vw, 420px"
                          : "(max-width: 768px) 50vw, 320px"
                    }
                    className="object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-105"
                  />
                </div>

                {/* Mobile compact caption for grid items 02-05 */}
                {!space.mobileFull ? (
                  <>
                    <figcaption className="md:hidden px-3 py-2 flex items-center justify-between gap-1 border-t border-light-outline-variant">
                      <span className="font-title text-body-md text-espresso truncate">
                        {space.title}
                      </span>
                      <span className="font-mono text-label-sm tabular-nums text-brass-deep shrink-0">
                        {space.number}
                      </span>
                    </figcaption>
                    <figcaption className="hidden md:flex px-4 py-3 items-center justify-between gap-3 border-t border-light-outline-variant">
                      <div>
                        <span className="font-title text-title-md text-espresso block">
                          {space.title}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {space.subtitle}
                        </span>
                      </div>
                      <span className="font-mono text-label-sm tabular-nums text-brass-deep shrink-0">
                        {space.number}
                      </span>
                    </figcaption>
                  </>
                ) : (
                  <figcaption className="px-3.5 py-2.5 md:px-4 md:py-3 flex items-center justify-between gap-2 md:gap-3 border-t border-light-outline-variant">
                    <div>
                      <span className="font-title text-title-md text-espresso block">
                        {space.title}
                      </span>
                      <span className="font-body text-label-sm md:text-body-md text-light-on-surface-variant">
                        <span className="md:hidden">
                          {space.mobileSubtitle || space.subtitle}
                        </span>
                        <span className="hidden md:inline">{space.subtitle}</span>
                      </span>
                    </div>
                    <span className="font-mono text-label-sm tabular-nums text-brass-deep shrink-0">
                      {space.number}
                    </span>
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
