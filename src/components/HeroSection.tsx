import { FadeIn } from "./FadeIn";
import { Magnet } from "./Magnet";
import { ContactButton } from "./ContactButton";
import { Star } from "lucide-react";

export function HeroSection() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0C0C0C] select-none text-[#D7E2EA]"
    >
      {/* Decorative Glow Background */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[70vw] h-[40vh] bg-gradient-to-r from-purple-950/10 via-pink-950/5 to-orange-950/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Navbar Row */}
      <FadeIn y={-20} delay={0} duration={0.8}>
        <nav className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-30">
          <div className="flex gap-[6vw] md:gap-[8vw] lg:gap-[12vw] justify-between w-full">
            <button
              onClick={() => handleScroll("about")}
              className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-all duration-200 hover:opacity-70 cursor-pointer text-[#D7E2EA]"
            >
              About
            </button>
            <button
              onClick={() => handleScroll("services")}
              className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-all duration-200 hover:opacity-70 cursor-pointer text-[#D7E2EA]"
            >
              Services
            </button>
            <button
              onClick={() => handleScroll("reviews")}
              className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-all duration-200 hover:opacity-70 cursor-pointer text-[#D7E2EA]"
            >
              Reviews
            </button>
            <button
              onClick={() => handleScroll("contact")}
              className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-all duration-200 hover:opacity-70 cursor-pointer text-[#D7E2EA]"
            >
              Contact
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* Hero Title & Subtitle Container (Middle Z-index layer) */}
      <div className="relative flex flex-col items-center justify-center mt-6 sm:mt-12 md:-mt-1 md:pt-12 text-center z-0 pointer-events-none w-full">
        {/* Massive Primary Heading with Overflow-hidden wrapper */}
        <div className="overflow-hidden w-full px-4">
          <FadeIn y={40} delay={0.15} duration={0.85}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap text-[13vw] sm:text-[13.5vw] md:text-[14vw] lg:text-[14.5vw] text-center select-none">
              Barber Lounge
            </h1>
          </FadeIn>
        </div>

        {/* Small subtitle by Anwar */}
        <div className="overflow-hidden mt-1 md:-mt-2 select-none">
          <FadeIn y={20} delay={0.25} duration={0.8}>
            <h2 className="font-semibold uppercase tracking-[0.25em] text-sm sm:text-base md:text-xl lg:text-2xl text-[#D7E2EA]/85">
              by Anwar
            </h2>
          </FadeIn>
        </div>
      </div>

      {/* Hero Portrait / Main Visual - ABSOLUTE CENTER */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-fit pointer-events-auto">
        <FadeIn y={30} delay={0.6} duration={1}>
          <Magnet
            padding={150}
            strength={4}
            className="relative cursor-pointer group"
          >
            <img
              src="https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?q=80&w=1200&auto=format&fit=crop"
              alt="Barber Lounge by Anwar - Premium Barber shop"
              referrerPolicy="no-referrer"
              className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] h-[360px] sm:h-[460px] md:h-[560px] lg:h-[640px] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover shadow-[0_0_80px_rgba(0,0,0,0.8)] border border-[#D7E2EA]/20 transition-all duration-500 group-hover:scale-[1.01] group-hover:border-[#D7E2EA]/40"
            />

            {/* Glowing effect inside portrait */}
            <div className="absolute inset-0 rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 pointer-events-none" />
          </Magnet>
        </FadeIn>

        {/* Floating Trust Badge near bottom right of portrait */}
        <div className="absolute bottom-6 -right-6 sm:bottom-12 sm:-right-8 md:bottom-16 md:-right-10 z-20 pointer-events-auto">
          <FadeIn y={20} delay={0.75} duration={0.8}>
            <div
              onClick={() => handleScroll("reviews")}
              className="flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 backdrop-blur-md text-[#D7E2EA] font-semibold uppercase tracking-widest text-[10px] sm:text-xs px-4 py-2 md:px-5 md:py-2.5 shadow-xl hover:bg-[#D7E2EA] hover:text-[#0C0C0C] hover:border-transparent transition-all duration-300 cursor-pointer active:scale-95"
            >
              <span className="flex items-center text-amber-400 font-bold gap-0.5">
                4.8 <Star className="w-3.5 h-3.5 fill-current inline" />
              </span>
              <span className="opacity-40">|</span>
              <span>469 Reviews</span>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Bottom Row - Spanning full-width layout */}
      <div className="relative w-full z-20 px-6 sm:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end gap-6 mt-auto pointer-events-none">
        
        {/* Left Side Client Info */}
        <div className="pointer-events-auto select-none">
          <FadeIn y={20} delay={0.35} duration={0.8}>
            <p
              className="font-light uppercase tracking-wide leading-snug text-[#D7E2EA]/80"
              style={{ fontSize: "clamp(0.75rem, 1.3vw, 1.25rem)" }}
            >
              <span className="font-extrabold text-white block mb-0.5 sm:mb-1">Casablanca, Morocco</span>
              Premium barber lounge known for <br className="hidden sm:inline" />
              clean fades, sharp grooming, <br className="hidden sm:inline" />
              hygiene, &amp; polished experience.
            </p>
          </FadeIn>
        </div>

        {/* Right Side Book Now CTA button */}
        <div className="pointer-events-auto">
          <FadeIn y={20} delay={0.5} duration={0.8}>
            <ContactButton label="Book Now" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
