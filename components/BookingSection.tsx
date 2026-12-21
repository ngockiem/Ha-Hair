"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  BOOKING_ENABLED_SERVICES,
  BOOKING_SERVICE_OPTIONS,
  TIME_SLOTS,
} from "@/lib/salon-data";

interface BookingSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
  notes: string;
  onChangeNotes: (notes: string) => void;
  prefillResetKey: number;
}

function formatShortDay(dateObj: Date): string {
  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  return `${dayNames[dateObj.getDay()]}, ${dd}/${mm}`;
}

export function BookingSection({
  selectedService,
  onSelectService,
  notes,
  onChangeNotes,
  prefillResetKey,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const [isDateOpen, setIsDateOpen] = useState(false);
  const [todayDate, setTodayDate] = useState<Date | null>(null);
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    service: string;
    time: string;
    forPrefillKey: number;
  } | null>(null);

  const selectWrapperRef = useRef<HTMLDivElement>(null);
  const dateWrapperRef = useRef<HTMLDivElement>(null);

  const isDateTimeDisabled = !BOOKING_ENABLED_SERVICES.has(selectedService);
  const showDatePopover = isDateOpen && !isDateTimeDisabled;
  const visibleSubmittedInfo =
    submittedInfo && submittedInfo.forPrefillKey === prefillResetKey
      ? submittedInfo
      : null;

  useEffect(() => {
    function handleClickOutside(e: PointerEvent) {
      const target = e.target as Node;
      if (selectWrapperRef.current && !selectWrapperRef.current.contains(target)) {
        setIsSelectOpen(false);
      }
      if (dateWrapperRef.current && !dateWrapperRef.current.contains(target)) {
        setIsDateOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsSelectOpen(false);
        setIsDateOpen(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewYear, viewMonth, d));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const dateTimeDisplay = useMemo(() => {
    if (isDateTimeDisabled) {
      return { text: "Không áp dụng cho mục này", isValue: false };
    }
    if (selectedDate && selectedTime) {
      return { text: `${formatShortDay(selectedDate)} · ${selectedTime}`, isValue: true };
    }
    if (selectedDate) {
      return { text: `${formatShortDay(selectedDate)} · Chọn giờ`, isValue: true };
    }
    if (selectedTime) {
      return { text: `Chọn ngày · ${selectedTime}`, isValue: true };
    }
    return { text: "Chọn ngày & khung giờ", isValue: false };
  }, [isDateTimeDisabled, selectedDate, selectedTime]);

  const handleToggleDatePopover = () => {
    if (isDateTimeDisabled) return;
    if (!todayDate) {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      setTodayDate(now);
      setViewYear(now.getFullYear());
      setViewMonth(now.getMonth());
    }
    setIsDateOpen((prev) => !prev);
    setIsSelectOpen(false);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedInfo({
      name: fullName.trim() || "bạn",
      service: selectedService,
      time: dateTimeDisplay.isValue ? dateTimeDisplay.text : "Linh hoạt theo tư vấn",
      forPrefillKey: prefillResetKey,
    });
    setFullName("");
    setPhone("");
    onChangeNotes("");
    setSelectedDate(null);
    setSelectedTime("");
    onSelectService("Cắt & Tạo kiểu");
    setIsDateOpen(false);
    setIsSelectOpen(false);
  };

  return (
    <section
      id="dat-lich"
      className="border-t border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg lg:px-page-margin py-10 sm:py-section-sm lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter-xl lg:gap-16 items-start">
          {/* Left Salon Info */}
          <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-gutter-lg">
            <div className="flex flex-col gap-2 sm:gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                Đặt lịch hẹn
              </span>
              <h2 className="font-headline text-headline-lg sm:text-display-lg-mobile lg:text-display-lg text-espresso text-balance">
                Dành riêng khoảng thời gian <span className="italic text-brass-deep">cho bạn</span>
              </h2>
            </div>

            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant text-pretty">
              Để đảm bảo sự yên tĩnh và chu đáo cho mỗi vị khách, salon chỉ tiếp nhận tối đa 4 lượt khách trong cùng một khung giờ.
            </p>

            <div className="flex flex-col gap-3 sm:gap-gutter-md pt-3 sm:pt-gutter-md border-t border-light-outline-variant">
              <div className="flex flex-col gap-0.5 sm:gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                  Địa chỉ
                </span>
                <span className="font-body text-body-md text-espresso">
                  128 Đường Hùng Vương, Phường Bình Phước, Tỉnh Đồng Nai
                </span>
              </div>
              <div className="flex flex-col gap-0.5 sm:gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                  Giờ mở cửa
                </span>
                <span className="font-mono text-mono-md tabular-nums text-espresso">
                  Thứ 3 – Chủ Nhật · 09:30 – 20:00
                </span>
              </div>
              <div className="flex flex-col gap-0.5 sm:gap-1">
                <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                  Hotline
                </span>
                <a
                  href="tel:02713894210"
                  className="font-mono text-mono-md tabular-nums text-espresso hover:text-brass-deep transition-colors w-fit"
                >
                  0271 389 4210
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-warm-alabaster border border-light-outline-variant rounded-3xl p-5 sm:p-gutter-xl lg:p-12 shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-lg">
                <label className="flex flex-col gap-1.5 sm:gap-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    Họ và tên
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Anh"
                    className="w-full bg-warm-alabaster border border-light-outline-variant rounded-2xl px-4 py-3 font-body text-body-md text-espresso placeholder:text-light-outline hover:border-subtle-brass focus:outline-none focus:border-subtle-brass focus:ring-2 focus:ring-brass-tint transition-all duration-state-change"
                  />
                </label>

                <label className="flex flex-col gap-1.5 sm:gap-2">
                  <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                    Số điện thoại
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0903 123 456"
                    className="w-full bg-warm-alabaster border border-light-outline-variant rounded-2xl px-4 py-3 font-body text-body-md text-espresso placeholder:text-light-outline hover:border-subtle-brass focus:outline-none focus:border-subtle-brass focus:ring-2 focus:ring-brass-tint transition-all duration-state-change"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-lg">
                {/* Custom Service Selectbox */}
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <span
                    id="service-select-label"
                    className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant"
                  >
                    Nội dung quan tâm
                  </span>
                  <div className="relative" ref={selectWrapperRef}>
                    <input type="hidden" name="service" value={selectedService} />
                    <button
                      type="button"
                      onClick={() => {
                        setIsSelectOpen((prev) => !prev);
                        setIsDateOpen(false);
                      }}
                      aria-labelledby="service-select-label service-select-value"
                      aria-haspopup="listbox"
                      aria-expanded={isSelectOpen}
                      className="w-full flex items-center justify-between gap-3 bg-warm-alabaster border border-light-outline-variant rounded-2xl px-4 py-3 font-body text-body-md text-espresso text-left transition-all duration-state-change hover:border-subtle-brass focus:outline-none focus:border-subtle-brass focus:ring-2 focus:ring-brass-tint cursor-pointer touch-manipulation"
                    >
                      <span id="service-select-value" className="truncate">
                        {selectedService}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-brass-deep transition-transform duration-200 shrink-0 ${
                          isSelectOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isSelectOpen && (
                        <motion.ul
                          role="listbox"
                          aria-labelledby="service-select-label"
                          data-lenis-prevent
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 right-0 top-full mt-2 z-40 bg-warm-alabaster border border-light-outline-variant rounded-2xl shadow-lg py-1.5 max-h-72 overflow-y-auto"
                        >
                          {BOOKING_SERVICE_OPTIONS.map((opt) => {
                            const isSelected = selectedService === opt.value;
                            return (
                              <li key={opt.value}>
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={isSelected}
                                  onClick={() => {
                                    onSelectService(opt.value);
                                    if (!BOOKING_ENABLED_SERVICES.has(opt.value)) {
                                      setIsDateOpen(false);
                                    }
                                    setIsSelectOpen(false);
                                  }}
                                  className={`w-full flex items-center justify-between px-4 py-2.5 text-left font-body text-body-md text-espresso hover:bg-brass-tint transition-colors duration-state-change cursor-pointer touch-manipulation ${
                                    isSelected ? "bg-brass-tint/60" : ""
                                  }`}
                                >
                                  <span>{opt.value}</span>
                                  {isSelected && (
                                    <Check
                                      className="w-4 h-4 text-brass-deep shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>
                                {opt.dividerAfter && (
                                  <div className="my-1 border-t border-light-outline-variant" />
                                )}
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Custom Date & Time Picker */}
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  <span
                    id="datetime-picker-label"
                    className={`font-label text-label-sm uppercase tracking-widest transition-opacity ${
                      isDateTimeDisabled
                        ? "text-light-on-surface-variant opacity-60"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    Ngày &amp; khung giờ
                  </span>
                  <div className="relative" ref={dateWrapperRef}>
                    <input
                      type="hidden"
                      name="preferredTime"
                      value={dateTimeDisplay.isValue ? dateTimeDisplay.text : ""}
                    />
                    <button
                      type="button"
                      disabled={isDateTimeDisabled}
                      onClick={handleToggleDatePopover}
                      aria-labelledby="datetime-picker-label datetime-picker-value"
                      aria-haspopup="dialog"
                      aria-expanded={showDatePopover}
                      aria-disabled={isDateTimeDisabled}
                      className={`w-full flex items-center justify-between gap-3 border rounded-2xl px-4 py-3 font-body text-body-md text-left transition-all duration-state-change focus:outline-none focus:border-subtle-brass focus:ring-2 focus:ring-brass-tint touch-manipulation ${
                        isDateTimeDisabled
                          ? "bg-light-surface-container-low/70 border-light-outline-variant text-light-outline opacity-60 cursor-not-allowed"
                          : "bg-warm-alabaster border-light-outline-variant text-espresso hover:border-subtle-brass cursor-pointer"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Calendar
                          className={`w-4 h-4 shrink-0 ${
                            isDateTimeDisabled ? "text-light-outline" : "text-brass-deep"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          id="datetime-picker-value"
                          className={`truncate ${
                            isDateTimeDisabled
                              ? "text-light-outline"
                              : dateTimeDisplay.isValue
                                ? "text-espresso"
                                : "text-light-on-surface-variant"
                          }`}
                        >
                          {dateTimeDisplay.text}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-brass-deep transition-transform duration-200 shrink-0 ${
                          showDatePopover ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {showDatePopover && (
                        <motion.div
                          role="dialog"
                          aria-label="Chọn ngày và khung giờ hẹn"
                          data-lenis-prevent
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 right-0 top-full mt-2 z-40 bg-warm-alabaster border border-light-outline-variant rounded-2xl shadow-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              aria-label="Tháng trước"
                              className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-espresso hover:border-subtle-brass hover:bg-brass-tint transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass"
                            >
                              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <span className="font-headline text-title-md text-espresso font-medium">
                              Tháng {viewMonth + 1}, {viewYear}
                            </span>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              aria-label="Tháng sau"
                              className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-espresso hover:border-subtle-brass hover:bg-brass-tint transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass"
                            >
                              <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center mb-1">
                            <span className="font-label text-label-sm text-light-outline">T2</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">T3</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">T4</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">T5</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">T6</span>
                            <span className="font-label text-label-sm text-light-on-surface-variant">T7</span>
                            <span className="font-label text-label-sm text-brass-deep">CN</span>
                          </div>

                          <div className="grid grid-cols-7 gap-1 text-center mb-3">
                            {calendarCells.map((cellDate, idx) => {
                              if (!cellDate) return <span key={`empty-${idx}`} />;
                              const isPast = todayDate ? cellDate < todayDate : false;
                              const isMonday = cellDate.getDay() === 1;
                              const isUnavailable = isPast || isMonday;
                              const isToday =
                                todayDate && cellDate.getTime() === todayDate.getTime();
                              const isSelected =
                                selectedDate &&
                                cellDate.getTime() === selectedDate.getTime();

                              return (
                                <button
                                  key={cellDate.toISOString()}
                                  type="button"
                                  disabled={isUnavailable}
                                  onClick={() => setSelectedDate(cellDate)}
                                  className={`w-8 h-8 mx-auto rounded-full font-mono text-label-sm tabular-nums flex items-center justify-center transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass ${
                                    isUnavailable
                                      ? "text-light-outline opacity-45 cursor-not-allowed"
                                      : isSelected
                                        ? "bg-espresso text-on-espresso font-medium"
                                        : `text-espresso hover:bg-brass-tint ${
                                            isToday ? "border border-subtle-brass" : ""
                                          }`
                                  }`}
                                >
                                  {cellDate.getDate()}
                                </button>
                              );
                            })}
                          </div>

                          <div className="border-t border-light-outline-variant pt-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-label text-label-sm uppercase tracking-widest text-brass-deep">
                                Khung giờ
                              </span>
                              <span className="font-label text-label-sm text-light-on-surface-variant">
                                Nghỉ Thứ 2
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                              {TIME_SLOTS.map((slot) => {
                                const active = selectedTime === slot;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => {
                                      setSelectedTime(slot);
                                      if (selectedDate) {
                                        setIsDateOpen(false);
                                      }
                                    }}
                                    className={`py-1.5 rounded-xl border font-mono text-label-sm tabular-nums transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass ${
                                      active
                                        ? "bg-espresso text-on-espresso border-espresso"
                                        : "bg-warm-alabaster text-espresso border-light-outline-variant hover:border-subtle-brass hover:bg-brass-tint"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <label className="flex flex-col gap-1.5 sm:gap-2">
                <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
                  Ghi chú thêm (tùy chọn)
                </span>
                <textarea
                  name="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => onChangeNotes(e.target.value)}
                  placeholder="Độ dài tóc hiện tại hoặc yêu cầu stylist..."
                  className="w-full bg-warm-alabaster border border-light-outline-variant rounded-2xl px-4 py-3 font-body text-body-md text-espresso placeholder:text-light-outline hover:border-subtle-brass focus:outline-none focus:border-subtle-brass focus:ring-2 focus:ring-brass-tint transition-all duration-state-change"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-gutter-md pt-1 sm:pt-gutter-sm">
                <span className="order-2 sm:order-1 font-body text-label-sm sm:text-body-md text-light-on-surface-variant text-center sm:text-left">
                  Lễ tân sẽ gọi xác nhận trong vòng 30 phút.
                </span>
                <button
                  type="submit"
                  className="order-1 sm:order-2 btn-salon-silk w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-espresso text-on-espresso px-8 py-3.5 rounded-full font-label text-label-lg uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-subtle-brass focus-visible:ring-offset-2 focus-visible:ring-offset-warm-alabaster"
                >
                  <span>Gửi</span>
                  <ArrowRight className="w-4 h-4 btn-salon-arrow" aria-hidden="true" />
                </button>
              </div>

              <AnimatePresence>
                {visibleSubmittedInfo && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="border border-subtle-brass bg-brass-tint px-5 py-4 rounded-2xl"
                    role="status"
                  >
                    <p className="font-body text-body-md text-on-brass-tint">
                      Cảm ơn <strong>{visibleSubmittedInfo.name}</strong> đã gửi yêu cầu{" "}
                      <strong>{visibleSubmittedInfo.service}</strong> ({visibleSubmittedInfo.time}). Hạ Studio đã ghi nhận lịch hẹn và sẽ liên hệ xác nhận sớm nhất.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
