import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface GalleryCardData {
  num: string;
  name: string;
  category: string;
  leftTopImg: string;
  leftBottomImg: string;
  rightTallImg: string;
}

const CARDS_DATA: GalleryCardData[] = [
  {
    num: "01",
    name: "Sharp Fade",
    category: "Signature Cut",
    leftTopImg: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&auto=format&fit=crop",
    leftBottomImg: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop",
    rightTallImg: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
  },
  {
    num: "02",
    name: "Clean Grooming",
    category: "Beard & Detail",
    leftTopImg: "https://images.unsplash.com/photo-1593702295094-aea22597af65?q=80&w=400&auto=format&fit=crop",
    leftBottomImg: "https://images.unsplash.com/photo-1512690459411-b9245aed614b?q=80&w=400&auto=format&fit=crop",
    rightTallImg: "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?q=80&w=800&auto=format&fit=crop",
  },
  {
    num: "03",
    name: "Lounge Experience",
    category: "Atmosphere",
    leftTopImg: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=400&auto=format&fit=crop",
    leftBottomImg: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400&auto=format&fit=crop",
    rightTallImg: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop",
  },
];

export function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={containerRef}
      id="gallery"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-24 pb-32 z-10 w-full"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10">
        
        {/* Sticky Heading */}
        <div className="mb-20 text-center">
          <h2
            className="hero-heading font-black uppercase tracking-tight text-center leading-none"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            Gallery
          </h2>
          <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mt-4">
            Cinematic Stacking Catalog · Touch to Book
          </p>
        </div>

        {/* Sticky stacking container */}
        <div className="relative flex flex-col gap-24 sm:gap-32 md:gap-40 mt-12">
          {CARDS_DATA.map((card, idx) => {
            return (
              <StickyCard
                key={card.num}
                card={card}
                index={idx}
                totalCards={CARDS_DATA.length}
                parentProgress={scrollYProgress}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface StickyCardProps {
  key?: any;
  card: GalleryCardData;
  index: number;
  totalCards: number;
  parentProgress: any;
}

function StickyCard({ card, index, totalCards, parentProgress }: StickyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Set top value with index offset as requested
  const stickyTopOffset = 96 + index * 28; // ~ top-24 (96px) or top-32 (128px) plus step offsets

  // Calculate scaling transform
  const scaleValue = 1 - (totalCards - 1 - index) * 0.03;

  // Track the scroll of this specific card relative to viewport for dynamic scale factor
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  // Calculate dynamic scale transformation
  const scale = useTransform(scrollYProgress, [0, 1], [0.93, scaleValue]);

  const triggerBooking = () => {
    window.dispatchEvent(
      new CustomEvent("open-booking", { detail: { service: card.name } })
    );
  };

  return (
    <div
      ref={cardRef}
      className="sticky w-full h-[75vh] md:h-[80vh] min-h-[500px] sm:min-h-[580px] md:min-h-[640px] flex items-center justify-center top-0"
      style={{
        top: `${stickyTopOffset}px`,
      }}
    >
      <motion.div
        style={{
          scale,
        }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA]/20 bg-[#0C0C0C]/95 backdrop-blur-md p-5 sm:p-7 md:p-8 flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-[#D7E2EA]/10 relative group hover:border-[#D7E2EA]/40 transition-colors duration-500 overflow-hidden"
      >
        {/* Subtle internal gradient glow */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#B600A8]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#B600A8]/10 transition-colors duration-500" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#7621B0]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#7621B0]/10 transition-colors duration-500" />

        {/* Card Top Row Header */}
        <div className="flex flex-row justify-between items-center w-full z-10 border-b border-white/10 pb-4 mb-4">
          <div className="flex flex-row items-center gap-3 sm:gap-5">
            <span className="font-mono font-bold text-xs sm:text-sm text-[#D7E2EA]/50">
              [{card.num}]
            </span>
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-bold block">
                {card.category}
              </span>
              <h3 className="font-extrabold uppercase text-lg sm:text-xl md:text-2xl text-white tracking-tight">
                {card.name}
              </h3>
            </div>
          </div>

          {/* Book Now ghost button */}
          <button
            onClick={triggerBooking}
            className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-semibold uppercase tracking-widest px-5 py-2.5 sm:px-8 sm:py-3 text-[10px] sm:text-xs hover:bg-[#D7E2EA]/10 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer select-none"
          >
            Book Now
          </button>
        </div>

        {/* Card Bottom Row: Two-column responsive gallery grid */}
        <div className="relative flex-grow grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 md:gap-5 w-full overflow-hidden h-full">
          {/* Left Column (40% width on md+): 2 stacked images */}
          <div className="md:col-span-4 flex flex-row md:flex-col gap-3 sm:gap-4 h-full w-full">
            {/* Left Top image */}
            <div className="w-1/2 md:w-full relative overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] flex-grow">
              <img
                src={card.leftTopImg}
                alt={`${card.name} Detail view 1`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                style={{
                  height: "100%",
                }}
              />
            </div>

            {/* Left Bottom image */}
            <div className="w-1/2 md:w-full relative overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] flex-grow">
              <img
                src={card.leftBottomImg}
                alt={`${card.name} Detail view 2`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                style={{
                  height: "100%",
                }}
              />
            </div>
          </div>

          {/* Right Column (60% width on md+): 1 tall image */}
          <div className="md:col-span-6 relative overflow-hidden rounded-[24px] sm:rounded-[36px] md:rounded-[40px] h-2/5 md:h-full w-full">
            <img
              src={card.rightTallImg}
              alt={`${card.name} Showcase portrait`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
