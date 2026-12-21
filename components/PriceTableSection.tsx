"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PRICE_DATA, PRICE_TABS, type PriceCategoryKey } from "@/lib/salon-data";

export function PriceTableSection() {
  const [activeTab, setActiveTab] = useState<PriceCategoryKey>("cut");
  const rows = PRICE_DATA[activeTab];

  return (
    <section
      id="bang-gia"
      className="border-t border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 sm:py-section-sm lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl lg:gap-16">
          <div className="lg:col-span-4 flex flex-col gap-2 sm:gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
              Bảng giá tham khảo
            </span>
            <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
              Mức giá khởi điểm <span className="italic text-brass-deep">theo chất tóc</span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Mức giá niêm yết là chi phí khởi điểm đã bao gồm gội dưỡng thảo mộc và sấy tạo kiểu. Stylist sẽ kiểm tra độ dài, nền tóc thực tế và báo giá cụ thể trước khi làm.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-gutter-lg">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Danh mục bảng giá dịch vụ"
              className="flex flex-wrap items-center gap-2"
            >
              {PRICE_TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3.5 py-2 sm:px-4 rounded-full border font-label text-label-sm uppercase tracking-widest transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass ${
                      isActive
                        ? "border-espresso bg-espresso text-on-espresso"
                        : "border-light-outline-variant bg-warm-alabaster text-light-on-surface-variant hover:text-espresso hover:border-subtle-brass"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Responsive Price Table: Compact 2-column on mobile, full 3-column on md+ */}
            <div className="w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Mobile View */}
                  <table className="w-full border-collapse text-left md:hidden">
                    <thead>
                      <tr className="border-b border-espresso">
                        <th
                          scope="col"
                          className="py-3 pr-3 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                        >
                          Dịch vụ
                        </th>
                        <th
                          scope="col"
                          className="py-3 pl-3 text-right font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                        >
                          Chi phí
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      {rows.map((item) => (
                        <tr key={item.name}>
                          <td className="py-3.5 pr-3">
                            <span className="font-title text-title-md text-espresso block">
                              {item.name}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              {item.desc}
                            </span>
                          </td>
                          <td className="py-3.5 pl-3 text-right align-top whitespace-nowrap">
                            <span className="font-mono text-mono-md tabular-nums text-espresso block">
                              {item.price}
                            </span>
                            <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant">
                              {item.time}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Tablet & Desktop View */}
                  <div className="hidden md:block w-full overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-espresso">
                          <th
                            scope="col"
                            className="py-4 pr-6 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                          >
                            Dịch vụ
                          </th>
                          <th
                            scope="col"
                            className="py-4 px-6 font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                          >
                            Thời lượng
                          </th>
                          <th
                            scope="col"
                            className="py-4 pl-6 text-right font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                          >
                            Chi phí
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant">
                        {rows.map((item) => (
                          <tr
                            key={item.name}
                            className="transition-colors duration-state-change hover:bg-warm-alabaster"
                          >
                            <td className="py-5 pr-6">
                              <span className="font-title text-title-md text-espresso block">
                                {item.name}
                              </span>
                              <span className="font-body text-body-md text-light-on-surface-variant">
                                {item.desc}
                              </span>
                            </td>
                            <td className="py-5 px-6 font-mono text-mono-md tabular-nums text-light-on-surface-variant whitespace-nowrap">
                              {item.time}
                            </td>
                            <td className="py-5 pl-6 text-right font-mono text-mono-md tabular-nums text-espresso whitespace-nowrap">
                              {item.price}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant border-t border-light-outline-variant pt-4 text-pretty">
              * Lưu ý: Chi phí thực tế có thể thay đổi theo độ dài, chất tóc và ưu đãi từng thời điểm — stylist sẽ báo giá cụ thể trước khi thực hiện.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
