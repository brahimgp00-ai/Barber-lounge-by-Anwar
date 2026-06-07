import { useRef, useState, useEffect } from "react";

const row1Images = [
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512690459411-b9245aed614b?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470259078422-826894b933aa?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
];

const row2Images = [
  "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526045478516-99145907023c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1200&auto=format&fit=crop",
];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      
      // Calculate scroll offset formula as specified:
      // (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initial calculation
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Triple images for seamless infinite wrapping look
  const tripledRow1 = [...row1Images, ...row1Images, ...row1Images];
  const tripledRow2 = [...row2Images, ...row2Images, ...row2Images];

  // Map translation logic
  const row1X = scrollOffset - 200;
  const row2X = -(scrollOffset - 200);

  return (
    <section
      ref={sectionRef}
      id="marquee-section"
      className="relative overflow-hidden bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 w-full"
    >
      <div className="flex flex-col gap-3 md:gap-4 w-full">
        {/* Row 1: Moves RIGHT on scroll */}
        <div className="relative flex whitespace-nowrap overflow-hidden select-none">
          <div
            className="flex gap-3 md:gap-4 transitioning-transform"
            style={{
              transform: `translate3d(${row1X}px, 0px, 0px)`,
              willChange: "transform",
            }}
          >
            {tripledRow1.map((url, i) => (
              <img
                key={`r1-${i}`}
                src={url}
                alt="Barber Shop Concept Row 1"
                loading="lazy"
                className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[240px] md:h-[270px] rounded-2xl object-cover pointer-events-none border border-[#D7E2EA]/10 shadow-lg"
              />
            ))}
          </div>
        </div>

        {/* Row 2: Moves LEFT on scroll */}
        <div className="relative flex whitespace-nowrap overflow-hidden select-none">
          <div
            className="flex gap-3 md:gap-4 transitioning-transform"
            style={{
              transform: `translate3d(${row2X}px, 0px, 0px)`,
              willChange: "transform",
            }}
          >
            {tripledRow2.map((url, i) => (
              <img
                key={`r2-${i}`}
                src={url}
                alt="Barber Shop Concept Row 2"
                loading="lazy"
                className="w-[300px] sm:w-[360px] md:w-[420px] h-[200px] sm:h-[240px] md:h-[270px] rounded-2xl object-cover pointer-events-none border border-[#D7E2EA]/10 shadow-lg"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
