"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { SalonImage } from "@/components/SalonImage";
import { SERVICES } from "@/lib/salon-data";

interface ServicesSectionProps {
  onSelectService: (serviceName: string, note: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="dich-vu">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 sm:py-section-sm lg:py-section-lg">
        <div className="mb-6 sm:mb-12 text-center">
          <div className="flex flex-col items-center gap-2 sm:gap-gutter-md">
            <div className="flex flex-col items-center gap-2 sm:gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                Dịch vụ đặc trưng
              </span>
              <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
                Nghệ thuật chăm sóc <span className="italic text-brass-deep">tinh giản</span>
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant sm:bento-note-width mx-auto text-pretty">
              Mỗi liệu trình bắt đầu bằng buổi tư vấn 1:1 để thấu hiểu chất tóc, thói quen sinh hoạt và nét riêng của bạn.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="group h-full flex flex-col justify-between bg-warm-alabaster border border-light-outline-variant rounded-2xl sm:rounded-md overflow-hidden transition-all duration-state-change ease-state-change hover:border-subtle-brass hover:shadow-sm"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
                  <SalonImage
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className={`object-cover ${
                      service.objectTop ? "object-top" : ""
                    } transition-transform duration-image-hover ease-image-hover group-hover:scale-105`}
                  />
                  <div
                    className="hidden sm:block absolute inset-2.5 border border-light-outline-variant rounded-sm pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-warm-alabaster border border-light-outline-variant px-2.5 py-0.5 rounded-full font-mono text-label-sm tabular-nums text-brass-deep">
                    {service.number}
                  </span>
                </div>

                <div className="p-4 sm:p-gutter-xl sm:pb-0 flex flex-col gap-2.5 sm:gap-gutter-md">
                  <div className="flex items-center justify-between border-b border-light-outline-variant pb-2 sm:pb-3">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-widest text-brass-deep">
                      <Sparkles
                        className="hidden sm:inline-block w-3 h-3 text-subtle-brass"
                        aria-hidden="true"
                      />
                      {service.category}
                    </span>
                    <span className="font-mono text-mono-md tabular-nums text-light-on-surface-variant">
                      {service.duration}
                    </span>
                  </div>

                  <header>
                    <h3 className="font-headline text-title-lg sm:text-headline-md text-espresso">
                      {service.title}
                    </h3>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {service.desc}
                  </p>

                  {/* Mobile inline footer inside p-4 */}
                  <div className="sm:hidden pt-2.5 border-t border-light-outline-variant flex items-center justify-between">
                    <span className="font-mono text-mono-md tabular-nums text-espresso">
                      {service.price}
                    </span>
                    <a
                      href="#dat-lich"
                      onClick={() =>
                        onSelectService(
                          service.bookingService,
                          `Dịch vụ quan tâm: ${service.title}`
                        )
                      }
                      className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-widest text-brass-deep hover:text-espresso transition-colors"
                    >
                      <span>Đặt lịch</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Desktop editorial card footer */}
              <footer className="hidden sm:flex mx-gutter-xl my-gutter-xl mt-6 pt-4 border-t border-light-outline-variant items-center justify-between">
                <span className="font-mono text-mono-md tabular-nums text-espresso">
                  {service.price}
                </span>
                <a
                  href="#dat-lich"
                  onClick={() =>
                    onSelectService(
                      service.bookingService,
                      `Dịch vụ quan tâm: ${service.title}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-label text-label-lg uppercase tracking-widest text-brass-deep hover:text-espresso transition-colors duration-state-change"
                >
                  <span>Đặt lịch</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
