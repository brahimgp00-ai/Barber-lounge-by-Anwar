/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection } from "./components/HeroSection";
import { MarqueeSection } from "./components/MarqueeSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { GallerySection } from "./components/GallerySection";
import { ContactSection } from "./components/ContactSection";
import { BookingModal } from "./components/BookingModal";

export default function App() {
  return (
    <div className="relative w-full overflow-x-clip bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans">
      {/* 1. HeroSection */}
      <HeroSection />

      {/* 2. MarqueeSection */}
      <MarqueeSection />

      {/* 3. AboutSection */}
      <AboutSection />

      {/* 4. ServicesSection */}
      <ServicesSection />

      {/* 5. ReviewsSection */}
      <ReviewsSection />

      {/* 6. GallerySection */}
      <GallerySection />

      {/* 7. ContactSection */}
      <ContactSection />

      {/* Decoupled interactive Booking Overlay */}
      <BookingModal />
    </div>
  );
}
