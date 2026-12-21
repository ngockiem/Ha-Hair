"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { HairstyleMarquee } from "@/components/HairstyleMarquee";
import { TrendShowcase } from "@/components/TrendShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { PriceTableSection } from "@/components/PriceTableSection";
import { SpaceGallerySection } from "@/components/SpaceGallerySection";
import { BookingSection } from "@/components/BookingSection";
import { FooterAndTopButton } from "@/components/FooterAndTopButton";

export function HomeClient() {
  const [selectedService, setSelectedService] = useState("Cắt & Tạo kiểu");
  const [notes, setNotes] = useState("");
  const [prefillNoticeKey, setPrefillNoticeKey] = useState(0);

  const handleSelectBooking = (service: string, note: string) => {
    setSelectedService(service);
    setNotes(note);
    setPrefillNoticeKey((k) => k + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen flex flex-col">
          <SiteHeader />
          <main className="flex-1">
            <HeroSection />
            <HairstyleMarquee />
            <TrendShowcase onSelectBookingStyle={handleSelectBooking} />
            <ServicesSection onSelectService={handleSelectBooking} />
            <PriceTableSection />
            <SpaceGallerySection />
            <BookingSection
              selectedService={selectedService}
              onSelectService={setSelectedService}
              notes={notes}
              onChangeNotes={setNotes}
              prefillResetKey={prefillNoticeKey}
            />
          </main>
          <FooterAndTopButton />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
